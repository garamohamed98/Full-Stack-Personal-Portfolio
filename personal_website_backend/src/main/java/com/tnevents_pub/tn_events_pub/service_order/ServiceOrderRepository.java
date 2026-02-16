package com.tnevents_pub.tn_events_pub.service_order;

import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ServiceOrderRepository extends JpaRepository<ServiceOrder, Long> {

    @Query("SELECT sr FROM ServiceOrder sr")
    List<ServiceOrder> selectAllSummaries();

}
