package com.webshopbe.utils;

import java.util.Date;

import org.springframework.stereotype.Component;

import com.webshopbe.model.Customer;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

@Component
public class JwtUtil {
    // @Value("${jwt.secret-key}")
    private static String secretKey = "jwtsecretkey";

    public static String generateToken(Customer customer) {

        return Jwts.builder()
                .setSubject(customer.getUsername())
                .setId(customer.getId())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 3600_000))
                .signWith(SignatureAlgorithm.HS256, secretKey)
                .compact();
    }

    public static String extractTokenFromAuthHeader(String authHeader) {
        String token = authHeader;
        if (authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);
        }
        return token;
    }

    public static String extractIdFromAuthHeader(String authHeader) {
        String token = extractTokenFromAuthHeader(authHeader);
        String customerId = extractId(token);

        return customerId;
    }

    public static String extractUsername(String token) {
        return Jwts.parser()
                .setSigningKey(secretKey)
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    public static String extractId(String token) {
        return Jwts.parser()
                .setSigningKey(secretKey)
                .parseClaimsJws(token)
                .getBody()
                .getId();
    }

    public static boolean validateToken(String token, String id) {
        return id.equals(extractId(token));
    }
}
