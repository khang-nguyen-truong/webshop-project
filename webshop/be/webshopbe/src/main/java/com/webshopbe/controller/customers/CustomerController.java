package com.webshopbe.controller.customers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.webshopbe.model.Customer;
import com.webshopbe.service.CustomerService;
import com.webshopbe.utils.JwtUtil;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/customer")
public class CustomerController {
    @Autowired
    private CustomerService customerService;

    @GetMapping
    public ResponseEntity<Customer> getCustomerById(@RequestHeader("Authorization") String authHeader) {
        String token = JwtUtil.extractTokenFromAuthHeader(authHeader);
        String customerId = JwtUtil.extractId(token);
        Customer customer = customerService.getCustomerById(customerId);
        return customer != null
                ? ResponseEntity.ok(customer)
                : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Customer> updateCustomer(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody Customer customer) {       
        String token = JwtUtil.extractTokenFromAuthHeader(authHeader);
        String customerId = JwtUtil.extractId(token);

        if (customerService.getCustomerById(customerId) == null) {
            return ResponseEntity.notFound().build();
        }

        Customer updated = customerService.update(customerId, customer);
        return ResponseEntity.ok(updated);
    }
}
