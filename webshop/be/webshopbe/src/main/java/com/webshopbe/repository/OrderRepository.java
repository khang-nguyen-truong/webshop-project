package com.webshopbe.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import com.webshopbe.model.Order;

public interface OrderRepository extends MongoRepository<Order, String> {
    @Query("{ 'customerId': ?0 }")
    List<Order> findAllByCustomerId(String customerId);
}