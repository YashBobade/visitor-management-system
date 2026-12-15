package com.office.visitor_app.service;

import com.office.visitor_app.dto.VisitorRequest;
import com.office.visitor_app.dto.VisitorResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface VisitorService {

    VisitorResponse createVisitor(VisitorRequest request, MultipartFile image);

    List<VisitorResponse> getAllVisitors();

    List<VisitorResponse> getTodayVisitors();

    VisitorResponse getVisitorById(Long id);

    VisitorResponse updateVisitor(Long id, VisitorRequest request, MultipartFile image);

    void deleteVisitor(Long id);
}