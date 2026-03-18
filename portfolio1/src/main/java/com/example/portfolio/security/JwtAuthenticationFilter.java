package com.example.portfolio.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;

/**
 * JwtAuthenticationFilter - Validates JWT tokens in incoming requests
 * 
 * This filter:
 * - Extracts JWT token from the Authorization header (Bearer <token>)
 * - Validates the token signature and expiration
 * - Extracts the username from the token
 * - Sets the authentication in SecurityContextHolder for downstream processing
 * - Allows request to continue if token is valid
 * - Returns 401 Unauthorized if token is missing or invalid
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    /**
     * Filters each request to validate JWT token
     */
    @Override
protected void doFilterInternal(HttpServletRequest request,
                                HttpServletResponse response,
                                FilterChain filterChain)
        throws ServletException, IOException {

    String path = request.getServletPath();

    // ✅ Skip authentication for login and public endpoints
    if (path.equals("/api/admin/login") ||
        path.startsWith("/api/cv") ||
        path.equals("/api/config") ||
        path.equals("/api/messages")) {

        filterChain.doFilter(request, response);
        return;
    }

    try {
        String token = extractTokenFromRequest(request);

        if (token != null && jwtUtil.validateToken(token)) {

            String username = jwtUtil.extractUsername(token);

            UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                            username,
                            null,
                            new ArrayList<>()
                    );

            SecurityContextHolder.getContext().setAuthentication(authentication);
        }

    } catch (Exception ex) {
        SecurityContextHolder.clearContext();
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        return;
    }

    filterChain.doFilter(request, response);
}

    /**
     * Extracts JWT token from the Authorization header
     * Expected format: "Authorization: Bearer <token>"
     * 
     * @param request The HTTP request
     * @return The JWT token string, or null if not found
     */
    private String extractTokenFromRequest(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7); // Remove "Bearer " prefix (7 characters)
        }

        return null;
    }
}
