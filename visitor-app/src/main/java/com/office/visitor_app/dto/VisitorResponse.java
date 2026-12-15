package com.office.visitor_app.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class VisitorResponse {
    private Long id;
    private String phoneNumber;
    private String firstName;
    private String lastName;
    private String address;
    private String purpose;
    private String reference;
    private String interviewer;
    private String remark;
    private LocalDate visitDate;
    private String imageUrl;
    private String refContact;
    private boolean isRevisit;
}
