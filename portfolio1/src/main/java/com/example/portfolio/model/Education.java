package com.example.portfolio.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "education")
public class Education {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String institution;
    private String degree;
    private String field;
    private String startYear;
    // private Integer endYear;
    private String description;
    private String certificateUrl;

    @Column(name = "created_at")
    private Instant createdAt = Instant.now();

    public Education() {}

    public Education(String institution, String degree, String field, String startYear) {
        this.institution = institution;
        this.degree = degree;
        this.field = field;
        this.startYear = startYear;
        // this.endYear = endYear;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getField() {
        return field;
    }

    public void setField(String field) {
        this.field = field;
    }

    public String getStartYear() {
        return startYear;
    }

    public void setStartYear(String startYear) {
        this.startYear = startYear;
    }

    // public Integer getEndYear() {
    //     return endYear;
    // }

    // public void setEndYear(Integer endYear) {
    //     this.endYear = endYear;
    // }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCertificateUrl() {
        return certificateUrl;
    }

    public void setCertificateUrl(String certificateUrl) {
        this.certificateUrl = certificateUrl;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
