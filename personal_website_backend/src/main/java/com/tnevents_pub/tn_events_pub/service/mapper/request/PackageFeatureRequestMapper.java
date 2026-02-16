package com.tnevents_pub.tn_events_pub.service.mapper.request;

import com.tnevents_pub.tn_events_pub.service.dto.request.PackageFeatureRequest;
import com.tnevents_pub.tn_events_pub.service.entity.PackageFeature;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PackageFeatureRequestMapper {
    PackageFeature toPackageFeature(PackageFeatureRequest packageFeatureRequest);
}
