package PPs.ShoppingApp.security;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class AdminSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminSeeder.class);

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final String adminUsername;
    private final String adminPassword;

    public AdminSeeder(UserRepository userRepo,
                       PasswordEncoder encoder,
                       @Value("${app.admin.username}") String adminUsername,
                       @Value("${app.admin.password}") String adminPassword) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.adminUsername = adminUsername;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {
        if (adminUsername.isBlank() || adminPassword.isBlank()) {
            log.info("ADMIN_USERNAME / ADMIN_PASSWORD not set, skipping admin creation");
            return;
        }
        if (userRepo.existsByUsername(adminUsername)) {
            log.info("Admin '{}' already exists", adminUsername);
            return;
        }

        AppUser admin = new AppUser();
        admin.setUsername(adminUsername);
        admin.setPasswordHash(encoder.encode(adminPassword));
        admin.setRoles(Set.of(Role.ROLE_USER, Role.ROLE_ADMIN));
        userRepo.save(admin);

        log.info("Admin account '{}' created", adminUsername);
    }
}