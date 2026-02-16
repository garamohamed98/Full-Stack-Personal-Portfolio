package com.tnevents_pub.tn_events_pub.service.repository;

import com.tnevents_pub.tn_events_pub.service.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ServiceRepository extends JpaRepository<Service, Long> {

    @Query("SELECT s FROM Service s WHERE s.id =:id")
    Optional<Service> findServiceById(Long id);

    @Query("SELECT s FROM Service s")
    List<Service> getServicesList();
}
