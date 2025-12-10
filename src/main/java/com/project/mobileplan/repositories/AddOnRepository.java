package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.AddOn;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AddOnRepository extends JpaRepository<AddOn, Long> {
    List<AddOn> findAllByIdIn(List<Long> ids);
}