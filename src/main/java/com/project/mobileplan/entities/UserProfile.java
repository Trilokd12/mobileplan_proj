package com.project.mobileplan.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "user_profiles")
@Getter
@Setter
@NoArgsConstructor
public class UserProfile {

    @Id
    private Long id; // Same ID as the Users table (shared primary key)

    // Editable details
    private String firstName;
    private String lastName;
    private String addressLine1;
    private String city;
    private String postalCode;

    // One-to-One mapping: User is the owning side in the database
    @OneToOne(fetch = FetchType.LAZY)
    @MapsId // Indicates that the primary key is also a foreign key
    @JoinColumn(name = "user_id")
    private Users user;

    public UserProfile(Users user) {
        this.user = user;
    }
}
