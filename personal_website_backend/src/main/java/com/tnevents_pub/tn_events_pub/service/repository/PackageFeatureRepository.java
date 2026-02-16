package com.tnevents_pub.tn_events_pub.service.repository;

import com.tnevents_pub.tn_events_pub.service.entity.PackageFeature;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface PackageFeatureRepository extends JpaRepository<PackageFeature,Long> {

    @Query("SELECT pf FROM PackageFeature pf WHERE pf.id = :id")
    Optional<PackageFeature> findPackageFeatureById(Long id);
}
