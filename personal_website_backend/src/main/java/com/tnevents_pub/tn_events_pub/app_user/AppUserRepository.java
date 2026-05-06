package com.tnevents_pub.tn_events_pub.app_user;

import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser,Long> {


    @Query("SELECT u FROM AppUser u WHERE u.username = :username")
    Optional<AppUser> findByUsername(@Param("username") String username);

    @Query("SELECT u FROM AppUser u")
    List<AppUser> selectAllUsers();

    @Query("SELECT email from AppUser")
    List<String> selectAllUsersEmails();
}
