package com.aanya.fashion_ecommerce.Entity;

import jakarta.persistence.*;

@Entity
public class OutfitSuggestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String style; // e.g. "Casual", "Formal", etc.

    @Column(length = 1000)
    private String productIds; // Comma-separated list of product IDs e.g. "1,3,5"

    private String description;

    public OutfitSuggestion() {}

    public OutfitSuggestion(String style, String productIds, String description) {
        this.style = style;
        this.productIds = productIds;
        this.description = description;
    }

    // Getters & Setters
    public Long getId() { return id; }

    public String getStyle() { return style; }
    public void setStyle(String style) { this.style = style; }

    public String getProductIds() { return productIds; }
    public void setProductIds(String productIds) { this.productIds = productIds; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
