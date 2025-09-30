package com.aanya.fashion_ecommerce.Controller;

import com.aanya.fashion_ecommerce.Entity.OutfitSuggestion;
import com.aanya.fashion_ecommerce.Service.OutfitSuggestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/outfits")
public class OutfitSuggestionController {

    @Autowired
    private OutfitSuggestionService suggestionService;

    // GET Suggestion by Style
    @GetMapping("/suggest")
    public OutfitSuggestion getSuggestion(@RequestParam String style) {
        return suggestionService.suggestByStyle(style);
    }

    // POST New Suggestion (admin use)
    @PostMapping
    public OutfitSuggestion createSuggestion(@RequestBody OutfitSuggestion suggestion) {
        return suggestionService.addSuggestion(suggestion);
    }
}

