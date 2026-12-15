package com.office.visitor_app.service.impl;

import com.office.visitor_app.dto.VisitorRequest;
import com.office.visitor_app.dto.VisitorResponse;
import com.office.visitor_app.exception.ResourceNotFoundException;
import com.office.visitor_app.model.Visitor;
import com.office.visitor_app.repository.VisitorRepository;
import com.office.visitor_app.service.VisitorService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class VisitorServiceImpl implements VisitorService {

    private final VisitorRepository repository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public VisitorServiceImpl(VisitorRepository repository) {
        this.repository = repository;
    }

    @Override
    public VisitorResponse createVisitor(VisitorRequest request, MultipartFile image) {
        Visitor v = new Visitor();
        mapRequest(v, request);

        // REVISIT LOGIC: Check karo ki phone number pehle se hai ya nahi
        List<Visitor> existingVisitors = repository.findByPhoneNumber(request.getPhoneNumber());
        if (!existingVisitors.isEmpty()) {
            v.setRevisit(true);
        }

        // Date handle karo
        v.setVisitDate(
                (request.getVisitDate() != null && !request.getVisitDate().isEmpty())
                        ? LocalDate.parse(request.getVisitDate())
                        : LocalDate.now()
        );

        if (image != null && !image.isEmpty()) {
            v.setImagePath(saveImage(image));
        }

        return mapResponse(repository.save(v));
    }

    @Override
    public List<VisitorResponse> getAllVisitors() {
        return repository.findAll().stream()
                .map(this::mapResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<VisitorResponse> getTodayVisitors() {
        return repository.findByVisitDate(LocalDate.now()).stream()
                .map(this::mapResponse)
                .collect(Collectors.toList());
    }

    @Override
    public VisitorResponse getVisitorById(Long id) {
        Visitor v = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + id));
        return mapResponse(v);
    }

    @Override
    public VisitorResponse updateVisitor(Long id, VisitorRequest request, MultipartFile image) {
        Visitor v = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + id));

        mapRequest(v, request);

        // Update karte waqt date check karo
        if (request.getVisitDate() != null && !request.getVisitDate().isEmpty()) {
            v.setVisitDate(LocalDate.parse(request.getVisitDate()));
        }

        // Agar nayi image aayi hai toh save karo
        if (image != null && !image.isEmpty()) {
            v.setImagePath(saveImage(image));
        }

        return mapResponse(repository.save(v));
    }

    @Override
    public void deleteVisitor(Long id) {
        Visitor v = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + id));

        // Image file ko disk se delete karo
        if (v.getImagePath() != null) {
            try {
                Files.deleteIfExists(Paths.get(uploadDir, v.getImagePath()));
            } catch (IOException ignored) {}
        }
        repository.delete(v);
    }

    // ============ HELPERS ============

    private void mapRequest(Visitor v, VisitorRequest r) {
        v.setPhoneNumber(r.getPhoneNumber());
        v.setFirstName(r.getFirstName());
        v.setLastName(r.getLastName());
        v.setAddress(r.getAddress());
        v.setPurpose(r.getPurpose());
        v.setReference(r.getReference());
        v.setInterviewer(r.getInterviewer());
        v.setRemark(r.getRemark());
        v.setRefContact(r.getRefContact());
    }

    private VisitorResponse mapResponse(Visitor v) {
        VisitorResponse r = new VisitorResponse();
        r.setId(v.getId());
        r.setPhoneNumber(v.getPhoneNumber());
        r.setFirstName(v.getFirstName());
        r.setLastName(v.getLastName());
        r.setAddress(v.getAddress());
        r.setPurpose(v.getPurpose());
        r.setReference(v.getReference());
        r.setInterviewer(v.getInterviewer());
        r.setRemark(v.getRemark());
        r.setVisitDate(v.getVisitDate());
        r.setRefContact(v.getRefContact());

        // Revisit status frontend ko bhejo
        r.setRevisit(v.isRevisit());

        if (v.getImagePath() != null) {
            r.setImageUrl("http://localhost:8080/uploads/" + v.getImagePath());
        }
        return r;
    }

    private String saveImage(MultipartFile image) {
        try {
            Path folder = Paths.get(uploadDir);
            if (!Files.exists(folder)) {
                Files.createDirectories(folder);
            }
            String ext = "";
            String original = image.getOriginalFilename();
            if (original != null && original.contains(".")) {
                ext = original.substring(original.lastIndexOf("."));
            }
            String fileName = UUID.randomUUID() + ext;
            Files.copy(image.getInputStream(), folder.resolve(fileName), StandardCopyOption.REPLACE_EXISTING);
            return fileName;
        } catch (IOException e) {
            throw new RuntimeException("Image save failed: " + e.getMessage());
        }
    }
}