package com.webshopbe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.webshopbe.model.Customer;
import com.webshopbe.model.dto.AuthenticationDTO;
import com.webshopbe.service.AuthenticationService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/authentication")
public class AuthenticationController {
    @Autowired
    private AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationDTO> register(@RequestBody Customer customer) {
        AuthenticationDTO authentication = authenticationService.register(customer);
        return ResponseEntity.ok(authentication);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationDTO> login(@RequestBody Customer customer) {
        AuthenticationDTO authenticationDto = authenticationService.login(customer);
        return authenticationDto != null
                ? ResponseEntity.ok(authenticationDto)
                : ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }
}
