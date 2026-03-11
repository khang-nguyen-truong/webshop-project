package com.webshopbe.model;

import java.util.HashSet;
import java.util.Set;

public class Product {
    private String id;

    private String name;
    private Integer stock;
    private Double price;
    private String description;
    
    private Set<String> categories = new HashSet<>();

    public Product() {
    }

    public Product(String name, int stock, double price) {
        this.name = name;
        this.stock = stock;
        this.price = price;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Set<String> getCategories() {
        return categories;
    }

    public void setCategories(Set<String> categories) {
        this.categories = categories;
    }
    
    @Override
    public String toString() {
        return String.join(
                "Product {",
                "id=" + id,
                "name=" + name,
                "stock=" + stock,
                "price=" + price,
                "");
    }
}
