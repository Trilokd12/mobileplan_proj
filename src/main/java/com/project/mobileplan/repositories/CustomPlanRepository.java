package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.CustomPlan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomPlanRepository extends JpaRepository<CustomPlan, Long> {
}
