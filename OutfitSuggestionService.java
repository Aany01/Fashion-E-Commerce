package com.aanya.fashion_ecommerce.Service;

import com.aanya.fashion_ecommerce.Entity.OutfitSuggestion;
import com.aanya.fashion_ecommerce.Repository.OutfitSuggestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OutfitSuggestionService {

    @Autowired
    private OutfitSuggestionRepository suggestionRepository;

    public OutfitSuggestion suggestByStyle(String style) {
        return suggestionRepository.findByStyleIgnoreCase(style).orElse(null);
    }

    public OutfitSuggestion addSuggestion(OutfitSuggestion suggestion) {
        return suggestionRepository.save(suggestion);
    }
}
