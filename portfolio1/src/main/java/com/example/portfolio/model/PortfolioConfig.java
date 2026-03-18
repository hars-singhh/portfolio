package com.example.portfolio.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
public class PortfolioConfig {

    @Id
    private Long id = 1L; // singleton row

    @Column(name = "json_content", columnDefinition = "LONGTEXT")
    private String jsonContent;

    private Instant updatedAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJsonContent() {
        return jsonContent;
    }

    public void setJsonContent(String jsonContent) {
        this.jsonContent = jsonContent;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}
