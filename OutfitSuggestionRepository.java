package com.aanya.fashion_ecommerce.Repository;

import com.aanya.fashion_ecommerce.Entity.OutfitSuggestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OutfitSuggestionRepository extends JpaRepository<OutfitSuggestion, Long> {
    Optional<OutfitSuggestion> findByStyleIgnoreCase(String style);
}
