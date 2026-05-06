package com.tnevents_pub.tn_events_pub.config;

import com.tnevents_pub.tn_events_pub.AbstractIntegrationTest;
import com.tnevents_pub.tn_events_pub.app_user.AppUserRepository;
import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import com.tnevents_pub.tn_events_pub.app_user.entity.Roles;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.persistence.EntityManager;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.util.Date;
import java.util.List;

@SpringBootTest
@AutoConfigureMockMvc
public class SecurityConfigTest extends AbstractIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private AppUserRepository appUserRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EntityManager entityManager;

    @Value("${jwt.access.secret}")
    private String ACCESS_SECRET_KEY ;

    private String generateToken(String username, List<String> roles){
        return Jwts.builder()
                .setSubject(username)
                .claim("roles",roles)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 15))
                .signWith(Keys.hmacShaKeyFor(ACCESS_SECRET_KEY.getBytes()))
                .compact();

    }

    @Test
    public void shouldReturnUnauthorized_whenAccessProtectedEndpoint() throws Exception{
        mockMvc.perform(MockMvcRequestBuilders.get("/api/user"))
                .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    }

    @Test
    @WithMockUser(username = "user", roles = {"user"})
    public void shouldReturnForbidden_whenHasDifferentRole() throws Exception{
        mockMvc.perform(MockMvcRequestBuilders.get("/api/user"))
                .andExpect(MockMvcResultMatchers.status().isForbidden());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    public void  shouldReturnOk_whenHasTheRole() throws Exception{
        mockMvc.perform(MockMvcRequestBuilders.get("/api/user"))
                .andExpect(MockMvcResultMatchers.status().isOk());
    }


    @Test
    @Transactional
    public void shouldReturnOk_whenValidJWT() throws Exception{

        appUserRepository.deleteAll();
        entityManager.flush();

        entityManager.createQuery("DELETE FROM Roles").executeUpdate();
        entityManager.flush();

        Roles adminRole = new Roles();
        adminRole.setName("ADMIN");
        entityManager.persist(adminRole);
        entityManager.flush();

        AppUser admin = new AppUser();
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("password"));
        admin.setRole(List.of(adminRole));
        appUserRepository.save(admin);

        String jwt =generateToken("admin",List.of("ADMIN"));
        mockMvc.perform(MockMvcRequestBuilders
                .get("/api/user")
                .header("Authorization","Bearer " +jwt)
        )
                .andExpect(MockMvcResultMatchers.status().isOk());
    }


    @Test
    public void shouldReturnUnauthorized_whenInvalidJWT() throws Exception{
        mockMvc.perform(MockMvcRequestBuilders
                        .get("/api/user")
                        .header("Authorization", "Bearer invalid_token")
                )
                .andExpect(MockMvcResultMatchers.status().isUnauthorized());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    public void shouldReturnOkAndDeleteCookies_whenLogout() throws Exception{
        mockMvc.perform(MockMvcRequestBuilders.post("/api/auth/logout"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.cookie().maxAge("JSESSIONID", 0))
                .andExpect(MockMvcResultMatchers.cookie().maxAge("refreshToken", 0));
    }

}
