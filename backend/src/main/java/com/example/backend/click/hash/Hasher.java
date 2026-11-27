package com.example.backend.click.hash;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.HexFormat;

@Component
public class Hasher {

    private static final String ALGORITHM = "HmacSHA256";

    private final SecretKey key;

    public Hasher(@Value("${app.click.hash-secret}") String secret){
        this.key = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), ALGORITHM);
    }

    public String hash(String value){
        try{
            Mac mac = Mac.getInstance(ALGORITHM);
            mac.init(key);
            return HexFormat.of().formatHex(mac.doFinal(value.getBytes(StandardCharsets.UTF_8)));
        }catch (GeneralSecurityException ex){
            throw new IllegalStateException(ex);
        }
    }
}
