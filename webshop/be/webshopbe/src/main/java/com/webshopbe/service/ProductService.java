package com.webshopbe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.webshopbe.gateway.ProductGateway;

@Service
public class ProductService {

    @Autowired
    private ProductGateway productGateway;

    public String listProducts() {
        return productGateway.listProducts();
    }

    public String listProductsByIds(String ids) {
        return productGateway.listProductsByIds(ids);
    }

    public String searchProducts(String query) {
        return productGateway.searchProducts(query);
    }

    public String getProductById(String id) {
        return productGateway.getProductById(id);
    }

    public String askProductById(String id, String query) {
        return productGateway.askProductById(id, query);
    }
}