package com.office.visitor_app.repository;

import com.office.visitor_app.model.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface VisitorRepository extends JpaRepository<Visitor, Long> {

    // Aaj ke visitors dhoondhne ke liye
    List<Visitor> findByVisitDate(LocalDate visitDate);

    // YEH NAYI LINE ADD KARNI HAI (Phone number se search karne ke liye)
    List<Visitor> findByPhoneNumber(String phoneNumber);
}