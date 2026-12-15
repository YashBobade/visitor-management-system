package com.office.visitor_app.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "references_table")
@Data
public class Reference {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String referenceName;

    @Column(nullable = false)
    private String contactNo;
}