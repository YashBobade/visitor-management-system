package com.office.visitor_app.dto;

import lombok.Data;

@Data
public class VisitorRequest {
    private String phoneNumber;
    private String firstName;
    private String lastName;
    private String address;
    private String purpose;
    private String reference;
    private String interviewer;
    private String remark;
    private String visitDate;
    private String refContact;
    private boolean isRevisit;
}
