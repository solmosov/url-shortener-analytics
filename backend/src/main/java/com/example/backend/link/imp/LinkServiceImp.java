package com.example.backend.link.imp;

import com.example.backend.link.Link;
import com.example.backend.link.LinkRepository;
import com.example.backend.link.LinkService;
import com.example.backend.link.dto.request.CreateLinkRequest;
import com.example.backend.link.dto.response.LinkResponse;
import com.example.backend.link.mapper.LinkMapper;
import com.example.backend.security.SecurityUtil;
import com.example.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LinkServiceImp implements LinkService {

    private final LinkRepository linkRepo;
    private final LinkMapper mapper;
    private final UserRepository userRepo;

    @Override
    public List<LinkResponse> getAll() {
        return linkRepo.findAll().stream()
                .map(mapper::toDto)
                .toList();
    }

    @Override
    public LinkResponse create(CreateLinkRequest request) {
        UUID authUserId = SecurityUtil.getCurrentUserId();

        Link newLink = Link.builder()
                .user(userRepo.getReferenceById(authUserId))
                .originalUrl(request.originalUrl())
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
    }

    @Override
    public Optional<String> resolve(String code) {
        return linkRepo.findByShortCode(code)
                .filter(l -> l.getExpiresAt() == null || l.getExpiresAt().isAfter(Instant.now()))
                .map(l -> {
                    recordClick(l.getId());
                    return l.getOriginalUrl();
                });
    }

    private void recordClick(UUID id) {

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
