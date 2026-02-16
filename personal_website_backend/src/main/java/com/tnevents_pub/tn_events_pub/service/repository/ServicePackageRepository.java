package com.tnevents_pub.tn_events_pub.service.repository;

import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ServicePackageRepository extends JpaRepository<ServicePackage, Long> {

    @Query("SELECT sp FROM ServicePackage sp WHERE sp.id = :id")
    Optional<ServicePackage> finServicePackageById(Long id);

    @Query("SELECT sp FROM ServicePackage sp WHERE sp.service.id = :serviceId")
    List<ServicePackage> getServicePackagesList(Long serviceId);
}
