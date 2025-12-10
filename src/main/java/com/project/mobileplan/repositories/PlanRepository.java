package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.Plan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface PlanRepository extends JpaRepository<Plan, Long>, JpaSpecificationExecutor<Plan> {
    // JpaRepository provides findAll(), findById(), etc.
}
