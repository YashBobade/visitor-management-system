package com.office.visitor_app.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "visitors")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Visitor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String phoneNumber;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(nullable = false)
    private String purpose;

    private String reference;

    // YEH NAYI LINE HAI
    @Column(name = "ref_contact")
    private String refContact;

    private String interviewer;

    @Column(nullable = false)
    private String remark;

    private LocalDate visitDate;

    private String imagePath;

    private LocalDateTime createdAt;

    @Column(name = "is_revisit")
    private boolean isRevisit = false;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.visitDate == null) {
            this.visitDate = LocalDate.now();
        }
    }


}