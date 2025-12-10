package com.project.mobileplan.repositories;

import com.project.mobileplan.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import com.project.mobileplan.entities.enums.OrderStatus;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    // Find the currently active order for a user (EPIC 5)
    Optional<Order> findByUserIdAndStatus(Long userId, OrderStatus status);

    // Find all orders for history (EPIC 7)
    List<Order> findAllByUserIdOrderByOrderDateDesc(Long userId);

    // Custom query to find the single most recent activated order that hasn't expired
    Optional<Order> findFirstByUserIdAndStatusOrderByActivationDateDesc(Long userId, OrderStatus status);
}
