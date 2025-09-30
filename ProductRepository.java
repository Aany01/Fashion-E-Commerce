package com.aanya.fashion_ecommerce.Repository;

import com.aanya.fashion_ecommerce.Entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {}

