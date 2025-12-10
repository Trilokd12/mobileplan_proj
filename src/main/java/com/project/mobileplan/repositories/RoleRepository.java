package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.enums.ERole;
import com.project.mobileplan.entities.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(ERole name);
}
