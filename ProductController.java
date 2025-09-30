package com.aanya.fashion_ecommerce.Controller;

import com.aanya.fashion_ecommerce.Entity.Product;
import com.aanya.fashion_ecommerce.Service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired
    private ProductService service;

    @GetMapping
    public List<Product> listAll() { return service.listAll(); }

    @GetMapping("/{id}")
    public Product get(@PathVariable Long id) { return service.get(id); }

    @PostMapping
    public Product add(@RequestBody Product product) { return service.save(product); }
}
