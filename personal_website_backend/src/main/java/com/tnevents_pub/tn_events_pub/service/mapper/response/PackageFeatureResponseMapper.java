package com.tnevents_pub.tn_events_pub.service.mapper.response;

import com.tnevents_pub.tn_events_pub.service.dto.response.PackageFeatureResponse;
import com.tnevents_pub.tn_events_pub.service.entity.PackageFeature;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PackageFeatureResponseMapper {

    PackageFeatureResponse toPackageFeatureResponse(PackageFeature packageFeature);
}
