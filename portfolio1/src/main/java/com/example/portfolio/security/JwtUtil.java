package com.example.portfolio.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.function.Function;

/**
 * JwtUtil - Handles JWT token generation, validation, and claims extraction
 * 
 * This component is responsible for:
 * - Generating JWT tokens for authenticated users
 * - Validating JWT token signatures and expiration
 * - Extracting claims (username, expiration, etc.) from tokens
 */
@Component
public class JwtUtil {

    // Secret key for signing JWT tokens - in production, use environment variable
    @Value("${jwt.secret:mySecureSecretKeyForJWTTokenGenerationWithMinimum256BitsThatIsAtLeast32Characters}")
    private String secretKey;

    // Token expiration time in milliseconds (24 hours)
    @Value("${jwt.expiration:86400000}")
    private long jwtExpirationMs;

    /**
     * Generates a JWT token for the given username
     * 
     * @param username The username to include in the token
     * @return A signed JWT token string
     */
    public String generateToken(String username) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        return Jwts.builder()
        .setSubject(username)
        .setIssuedAt(now)
        .setExpiration(expiryDate)
        .signWith(getSigningKey(), SignatureAlgorithm.HS512)
        .compact();
    }

    /**
     * Validates if a JWT token is valid (signature correct & not expired)
     * 
     * @param token The JWT token string to validate
     * @return true if valid, false otherwise
     */
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token);
            return true;
        } catch (SecurityException | io.jsonwebtoken.JwtException | IllegalArgumentException ex) {
            // Invalid signature, expired token, or malformed
            return false;
        }
    }

    /**
     * Extracts the username (subject) from a JWT token
     * 
     * @param token The JWT token string
     * @return The username stored in the token
     */
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    /**
     * Extracts the expiration date from a JWT token
     * 
     * @param token The JWT token string
     * @return The expiration date
     */
    public Date extractExpirationDate(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    /**
     * Generic method to extract any claim from a JWT token
     * 
     * @param token The JWT token string
     * @param claimsResolver Function to extract specific claim
     * @return The extracted claim value
     */
    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    /**
     * Extracts all claims from a JWT token
     * 
     * @param token The JWT token string
     * @return All claims from the token
     */
    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * Gets the signing key for JWT operations
     * Ensures minimum 256-bit key for HS512 algorithm
     * 
     * @return SecretKey for JWT signing
     */
    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(secretKey.getBytes());
    }
}
