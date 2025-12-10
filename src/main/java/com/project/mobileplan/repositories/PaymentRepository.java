package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    // For future lookups
}
