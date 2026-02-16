CREATE TABLE service_order_service_package(
    service_order_id BIGINT REFERENCES service_orders(id) ON DELETE CASCADE,
    service_package_id BIGINT REFERENCES service_packages(id) ON DELETE CASCADE,
    PRIMARY KEY(service_order_id, service_package_id)
)