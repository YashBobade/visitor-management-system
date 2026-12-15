package com.office.visitor_app.repository;

import com.office.visitor_app.model.Reference;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReferenceRepository extends JpaRepository<Reference, Long> {
    // agar zarurat pade toh
    Reference findByReferenceName(String referenceName);
}