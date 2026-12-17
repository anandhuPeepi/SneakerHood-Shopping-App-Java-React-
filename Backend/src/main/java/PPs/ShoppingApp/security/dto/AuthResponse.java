package PPs.ShoppingApp.security.dto;

import java.util.List;

public record AuthResponse(String token, String username, List<String> roles) {}