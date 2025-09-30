package com.aanya.fashion_ecommerce.Service;

import com.aanya.fashion_ecommerce.Entity.Product;
import com.aanya.fashion_ecommerce.Repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepository repo;

    public List<Product> listAll() { return repo.findAll(); }
    public Product get(Long id) { return repo.findById(id).orElse(null); }
    public Product save(Product product) { return repo.save(product); }
}

