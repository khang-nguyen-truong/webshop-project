package com.webshopbe.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.webshopbe.model.Customer;
import com.webshopbe.model.dto.AuthenticationDTO;
import com.webshopbe.repository.CustomerRepository;

@Service
public class AuthenticationService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthenticationService(
            CustomerRepository customerRepository,
            PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthenticationDTO register(Customer customer) {
        Customer foundCustomer = customerRepository.findByUsername(customer.getUsername());

        if (foundCustomer != null) {
            throw new RuntimeException("Username already exists");
        }

        customer.setHashedPassword(passwordEncoder.encode(customer.getPassword()));
        customer.clearSensitiveInfo();

        Customer newCustomer = customerRepository.save(customer);

        AuthenticationDTO authentication = new AuthenticationDTO(newCustomer);

        return authentication;
    }

    public AuthenticationDTO login(Customer customer) {
        Customer foundCustomer = customerRepository.findByUsername(customer.getUsername());

        if (foundCustomer == null) {
            throw new RuntimeException("No username found");
        }

        if (passwordEncoder.matches(customer.getPassword(), foundCustomer.getHashedPassword())) {
            AuthenticationDTO authenticationDto = new AuthenticationDTO(foundCustomer);
            return authenticationDto;
        } else {
            throw new RuntimeException("Wrong password");
        }

    }
}
