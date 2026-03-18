package com.webshopbe.controller.products;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.webshopbe.service.ProductService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public String listProducts(@RequestParam(required = false) String ids) {
        if (ids == null) {
            return productService.listProducts();

        } else {
            return productService.listProductsByIds(ids);
        }
    }

    @GetMapping("/search")
    public String searchProducts(@RequestParam(required = false) String query) {
        return productService.searchProducts(query);
    }

    @GetMapping("/{id}")
    public ResponseEntity<String> getProductById(@PathVariable String id) {
        String product = productService.getProductById(id);
        return product != null ? ResponseEntity.ok(product) : ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}/ask")
    public ResponseEntity<String> askProductById(
            @PathVariable String id,
            @RequestParam(required = false) String query) {
        String response = productService.askProductById(id, query);
        return ResponseEntity.ok(response);
    }

}