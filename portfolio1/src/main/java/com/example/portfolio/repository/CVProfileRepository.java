package com.example.portfolio.repository;

import com.example.portfolio.model.CVProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CVProfileRepository extends JpaRepository<CVProfile, Long> {
}
