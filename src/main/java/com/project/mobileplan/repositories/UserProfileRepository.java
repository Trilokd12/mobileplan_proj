package com.project.mobileplan.repositories;


import com.project.mobileplan.entities.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    // JpaRepository provides all necessary CRUD methods (save, findById, etc.)
    // The Long ID here corresponds to the Users.id due to the @MapsId mapping.
}
