package com.tnevents_pub.tn_events_pub.app_user;
import com.tnevents_pub.tn_events_pub.AbstractIntegrationTest;
import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Transactional
@ActiveProfiles("test")
public class AppUserRepositoryTest extends AbstractIntegrationTest {

    @Autowired
    private AppUserRepository appUserRepository;

    @Test
    public void shouldReturnUser_WhenFindingByUsername(){

        String username = "example";

        AppUser appUser1 = AppUser.builder()
                .username(username)
                .email("example@email.com")
                .role(new ArrayList<>())
                .password("password")
                .build();

        appUserRepository.save(appUser1);

        Optional<AppUser> appUserFounded = appUserRepository.findByUsername(username);

        Assertions.assertThat(appUserFounded)
                .isPresent()
                .get()
                .extracting(AppUser::getUsername)
                .isEqualTo(username);
    }

    @Test
    public void shouldReturnAllUsers_WhenUserExist(){
        appUserRepository.deleteAll();

        AppUser appUser1 = AppUser.builder()
                .username("example1")
                .email("example1@email.com")
                .role(new ArrayList<>())
                .password("password").build();
        AppUser appUser2 = AppUser.builder()
                .username("example2")
                .email("example2@email.com")
                .role(new ArrayList<>())
                .password("password").build();

        appUserRepository.save(appUser1);
        appUserRepository.save(appUser2);

        List<AppUser> appUserList = appUserRepository.selectAllUsers();

        Assertions.assertThat(appUserList).isNotNull().hasSize(2).containsExactlyInAnyOrderElementsOf(
                List.of(appUser1,appUser2)
        );
    }

    @Test
    public void shouldReturnAllUserEmails_WhenUsersExist(){
        appUserRepository.deleteAll();

        AppUser appUser1 = AppUser.builder()
                .username("example1")
                .email("example1@email.com")
                .role(new ArrayList<>())
                .password("password").build();
        AppUser appUser2 = AppUser.builder()
                .username("example2")
                .email("example2@email.com")
                .role(new ArrayList<>())
                .password("password").build();

        appUserRepository.save(appUser1);

        appUserRepository.save(appUser2);

        List<String> emailList = appUserRepository.selectAllUsersEmails();

        Assertions.assertThat(emailList).isNotNull().hasSize(2).containsExactlyInAnyOrder(
                appUser1.getEmail(),
                appUser2.getEmail()
        );
    }

}
