package com.example.backend.link.imp;

import com.example.backend.click.dto.response.ResolvedLink;
import com.example.backend.link.Link;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.LinkService;
import com.example.backend.link.cache.LinkCache;
import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import com.example.backend.link.mapper.LinkMapper;
import com.example.backend.security.SecurityUtil;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LinkServiceImp implements LinkService {

    private final LinkRepository linkRepo;
    private final LinkMapper mapper;
    private final UserRepository userRepo;
    private final LinkCache linkCache;

    @Override
    public Page<LinkResponse> getAll(Pageable pageable) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        return linkRepo.findAllByUserId(authUserId, pageable)
                .map(mapper::toDto);
    }

    @Override
    public LinkResponse create(CreateLinkRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        Link newLink = Link.builder()
                .user(userRepo.getReferenceById(authUserId))
                .originalUrl(request.originalUrl())
                .title(request.title())
                .shortCode(genUniqueCode())
                .expiresAt(request.expiresAt())
                .isActive(true)
                .totalClick(0)
                .build();

        var savedLink = linkRepo.save(newLink);

        return mapper.toDto(savedLink);
    }

    @Override
    public LinkResponse findById(UUID id) {
        return mapper.toDto(findByOwner(id));
    }

    @Override
    public void delete(UUID id) {
        var link = findByOwner(id);
        link.setActive(false);
        linkRepo.save(link);
        linkCache.evict(link.getShortCode());
    }

    @Override
    public ResolvedLink resolve(String code) {
        return linkCache.get(code)
                .orElseGet(() -> loadAndCache(code));
    }

    private ResolvedLink loadAndCache(String code) {
        return linkRepo.findByShortCode(code)
                .map(l -> {
                    var resolved = new ResolvedLink(l.getUser().getId(), l.getId(), l.getOriginalUrl(), l.getExpiresAt());
                    linkCache.put(code, resolved);
                    return resolved;
                })
                .orElse(null);
    }

    private Link findByOwner(UUID id) {
        return linkRepo.findByIdAndUserId(id, SecurityUtil.getCurrentUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    private String genUniqueCode() {
        String alphabet = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        SecureRandom random = new SecureRandom();

        String code;

        do {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 8; i++) {
                sb.append(alphabet.charAt(random.nextInt(alphabet.length())));
            }

            code = sb.toString();
        } while (linkRepo.findByShortCode(code).isPresent());

        return code;
    }
}
