package com.office.visitor_app.controller;

import com.office.visitor_app.dto.VisitorRequest;
import com.office.visitor_app.dto.VisitorResponse;
import com.office.visitor_app.service.VisitorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/visitors")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class VisitorController {

    private final VisitorService service;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<VisitorResponse> create(
            @ModelAttribute VisitorRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        return ResponseEntity.ok(service.createVisitor(request, image));
    }

    @GetMapping
    public ResponseEntity<List<VisitorResponse>> getAll() {
        return ResponseEntity.ok(service.getAllVisitors());
    }

    @GetMapping("/today")
    public ResponseEntity<List<VisitorResponse>> getToday() {
        return ResponseEntity.ok(service.getTodayVisitors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VisitorResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getVisitorById(id));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<VisitorResponse> update(
            @PathVariable Long id,
            @ModelAttribute VisitorRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        return ResponseEntity.ok(service.updateVisitor(id, request, image));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        service.deleteVisitor(id);
        return ResponseEntity.ok("Deleted successfully");
    }
}