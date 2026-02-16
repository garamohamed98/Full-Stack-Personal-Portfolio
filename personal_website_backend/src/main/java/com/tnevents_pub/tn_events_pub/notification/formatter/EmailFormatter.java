package com.tnevents_pub.tn_events_pub.notification.formatter;

import com.tnevents_pub.tn_events_pub.contact_message.entity.ContactMessage;
import com.tnevents_pub.tn_events_pub.service_order.entity.ServiceOrder;

public class EmailFormatter {
    public static String formatBody(ServiceOrder serviceOrder){
        return "📩 New Service Request Notification\n\n"

                + "👔 Company Information:\n"
                + " - Name: " + serviceOrder.getCompanyName() + "\n"
                + " - Sector: " + (serviceOrder.getBusinessSector() != null ? serviceOrder.getBusinessSector() : "N/A") + "\n"
                + " - Address: " + (serviceOrder.getCompanyAddress() != null ? serviceOrder.getCompanyAddress() : "N/A") + "\n"
                + " - Website: " + (serviceOrder.getCompanyWebsite() != null ? serviceOrder.getCompanyWebsite() : "N/A") + "\n\n"

                + "🧑 Contact Person:\n"
                + " - Name: " + serviceOrder.getFirstName() + " " + serviceOrder.getLastName() + "\n"
                + " - Position: " + (serviceOrder.getPositionTitle() != null ? serviceOrder.getPositionTitle() : "N/A") + "\n"
                + " - Email: " + serviceOrder.getEmailAddress() + "\n"
                + " - Phone: " + (serviceOrder.getPhoneNumber() != null ? serviceOrder.getPhoneNumber() : "N/A") + "\n\n"

                + "📊 Project Details:\n"
                + " - Objectives: " + (serviceOrder.getProjectObjectives() != null ? serviceOrder.getProjectObjectives() : "N/A") + "\n"
                + " - Target Audience: " + (serviceOrder.getTargetAudience() != null ? serviceOrder.getTargetAudience() : "N/A") + "\n"
                + " - Platforms/Channels: " + (serviceOrder.getPlatformsChannels() != null ? serviceOrder.getPlatformsChannels() : "N/A") + "\n"
                + " - Desired Start Date: " + (serviceOrder.getDesiredStartDate() != null ? serviceOrder.getDesiredStartDate() : "N/A") + "\n"
                + " - Duration: " + (serviceOrder.getProjectDuration() != null ? serviceOrder.getProjectDuration() : "N/A") + "\n\n"

                + "📝 Additional Requirements:\n"
                + (serviceOrder.getAdditionalRequirements() != null ? serviceOrder.getAdditionalRequirements() : "None") + "\n\n"

                // 🧩 Added Section for Service Packages
                + "📦 Selected Service Packages:\n"
                + (serviceOrder.getServicePackages() != null && !serviceOrder.getServicePackages().isEmpty()
                ? serviceOrder.getServicePackages().stream()
                .map(pkg -> {
                    StringBuilder pkgInfo = new StringBuilder();
                    pkgInfo.append(" - 📘 Package: ").append(pkg.getTitle()).append("\n")
                            .append("   💬 Description: ").append(pkg.getDescription()).append("\n")
                            .append("   💰 Price: ").append(pkg.isInPromotion()
                                    ? pkg.getPromotionPrice() + " (Promo)"
                                    : pkg.getPrice()).append("\n");

                    if (pkg.getPackageFeatures() != null && !pkg.getPackageFeatures().isEmpty()) {
                        pkgInfo.append("   🔹 Features:\n");
                        pkg.getPackageFeatures().forEach(feature ->
                                pkgInfo.append("     - ").append(feature.getFeature()).append("\n"));
                    }
                    pkgInfo.append("\n");
                    return pkgInfo.toString();
                })
                .reduce("", (a, b) -> a + b)
                : "No packages selected.\n\n"
        )

                + "⏰ Submitted At: " + java.time.ZonedDateTime.now() + "\n"
                + "------------------------------------------------------------\n"
                + "This is an automated notification from TN Events & Pub website.";

    }
    public static String formatBody(ContactMessage contactMessage){
        return "📩 New Contact Message Notification\n\n"
                + "🧑 Contact Information:\n"
                + " - Name: " + contactMessage.getFirstName() + " " + contactMessage.getLastName() + "\n"
                + " - Email: " + contactMessage.getEmail() + "\n"
                + " - Phone: " + (contactMessage.getPhoneNumber() != null ? contactMessage.getPhoneNumber() : "N/A") + "\n\n"

                + "💬 Message:\n"
                + contactMessage.getMessage() + "\n\n"

                + "⏰ Submitted At: " +
                (contactMessage.getCreatedAt() != null ? contactMessage.getCreatedAt() : java.time.Instant.now()) + "\n"
                + "------------------------------------------------------------\n"
                + "This is an automated notification from TN Events & Pub website.";
    }
}
