package com.webshopbe.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.webshopbe.model.Customer;

public interface CustomerRepository extends MongoRepository<Customer, String> {
    Customer findByUsername(String username);
}