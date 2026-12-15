package com.office.visitor_app.controller;

import com.office.visitor_app.model.Reference;
import com.office.visitor_app.repository.ReferenceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/references")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class ReferenceController {

    @Autowired
    private ReferenceRepository repository;

    @GetMapping
    public List<Reference> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Reference add(@RequestBody Reference ref) {
        return repository.save(ref);
    }

    // Update Reference
    @PutMapping("/{id}")
    public Reference update(@PathVariable Long id, @RequestBody Reference refDetails) {
        Reference ref = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reference not found with id: " + id));

        ref.setReferenceName(refDetails.getReferenceName());
        ref.setContactNo(refDetails.getContactNo());

        return repository.save(ref);
    }
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
