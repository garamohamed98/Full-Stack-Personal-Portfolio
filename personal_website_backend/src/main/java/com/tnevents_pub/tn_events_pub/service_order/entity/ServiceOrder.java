package com.tnevents_pub.tn_events_pub.service_order.entity;

import com.tnevents_pub.tn_events_pub.service.entity.ServicePackage;
import com.tnevents_pub.tn_events_pub.service_order.constants.PlatformsChannels;
import com.tnevents_pub.tn_events_pub.service_order.constants.ProjectDuration;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "service_orders")
public class ServiceOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "company_name", nullable = false)
    private String companyName;

    @Column(name = "business_sector")
    private String businessSector;

    @Column(name = "company_address")
    private String companyAddress;

    @Column(name = "company_website")
    private String companyWebsite;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(name = "last_name", nullable = false)
    private String lastName;

    @Column(name = "position_title")
    private String positionTitle;

    @Column(name = "email_address", nullable = false)
    private String emailAddress;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "project_objectives")
    private String projectObjectives;

    @Column(name = "target_audience")
    private String targetAudience;

    @Column(name = "platforms_channels", columnDefinition = "text[]")
    private List<String> platformsChannels;

    @Column(name = "desired_start_date")
    private LocalDate desiredStartDate;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "project_duration", columnDefinition = "project_duration")
    private ProjectDuration projectDuration;

    @Column(name = "additional_requirements")
    private String additionalRequirements;

    @Column(name = "is_read", insertable = false)
    private boolean read;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name="service_order_service_package",
            joinColumns = @JoinColumn(name = "service_order_id"),
            inverseJoinColumns = @JoinColumn(name = "service_package_id")
    )
    private List<ServicePackage> servicePackages;

    @Column(name = "created_at", updatable = false, insertable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

}
