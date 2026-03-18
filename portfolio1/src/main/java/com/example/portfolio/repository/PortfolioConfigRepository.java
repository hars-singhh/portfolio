package com.example.portfolio.repository;

import com.example.portfolio.model.PortfolioConfig;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PortfolioConfigRepository extends JpaRepository<PortfolioConfig, Long> {
}
