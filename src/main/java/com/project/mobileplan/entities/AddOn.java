package com.project.mobileplan.entities;

import com.project.mobileplan.entities.enums.AddOnType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;

@Entity
@Table(name = "addons")
@Getter
@Setter
@NoArgsConstructor
public class AddOn {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private BigDecimal price;

    @Enumerated(EnumType.STRING)
    private AddOnType type; // e.g., DATA, VOICE, ROAMING

    private int unitLimit; // e.g., 5 for 5GB or 100 for 100 Mins

}