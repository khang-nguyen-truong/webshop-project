package com.webshopbe.model.dto;

import com.webshopbe.model.Customer;
import com.webshopbe.utils.JwtUtil;

public class AuthenticationDTO {
    private String token;
    private Customer customer;

    public AuthenticationDTO() {
    }

    public AuthenticationDTO(Customer customer) {
        this.customer = customer;
        this.token = JwtUtil.generateToken(customer);
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Customer getCustomer() {
        return customer;
    }

}