package com.tnevents_pub.tn_events_pub.security.model;

import com.tnevents_pub.tn_events_pub.app_user.entity.AppUser;
import lombok.Builder;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.stream.Collectors;

@Builder
@RequiredArgsConstructor
public class UserPrincipal implements UserDetails {
    private final AppUser appUser;
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return this.appUser.getRole().stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" +role.getName())).collect(Collectors.toList());
    }

    @Override
    public String getPassword() {
        return appUser.getPassword();
    }

    @Override
    public String getUsername() {
        return appUser.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
