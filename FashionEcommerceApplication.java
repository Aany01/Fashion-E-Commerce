package com.aanya.fashion_ecommerce;

import com.aanya.fashion_ecommerce.Entity.OutfitSuggestion;
import com.aanya.fashion_ecommerce.Repository.OutfitSuggestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@SpringBootApplication
public class FashionEcommerceApplication {

	public static void main(String[] args) {
		SpringApplication.run(FashionEcommerceApplication.class, args);
    }
    @Bean
    CommandLineRunner run(OutfitSuggestionRepository repo) {
        return args -> {
            repo.save(new OutfitSuggestion(
                    "Casual",
                    "1,2,3",
                    "T-shirt with jeans and sneakers"
            ));

            repo.save(new OutfitSuggestion(
                    "Formal",
                    "4,5,6",
                    "Blazer with formal pants and leather shoes"
            ));
        };
    }
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173", "http://localhost:3000")
                        .allowedMethods("GET","POST","PUT","DELETE","OPTIONS");
            }
        };
    }

}
