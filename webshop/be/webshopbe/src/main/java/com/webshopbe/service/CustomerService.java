package com.webshopbe.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.webshopbe.model.Address;
import com.webshopbe.model.CreditCard;
import com.webshopbe.model.Customer;
import com.webshopbe.repository.CustomerRepository;
import com.webshopbe.utils.CardEncryptionUtil;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomerService(
            CustomerRepository customerRepository,
            PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Customer getCustomerById(String id) {
        return customerRepository.findById(id).orElse(null);
    }

    public Customer update(String id, Customer customer) {
        customer.setId(id);

        String encodedPassword = this.getCustomerById(id).getHashedPassword();
        if (checkIfFieldExist(customer.getPassword())) {
            encodedPassword = passwordEncoder.encode(customer.getPassword());
        }

        customer.setHashedPassword(encodedPassword);
        customer.clearSensitiveInfo();

        this.updateAddress(customer.getAddress());

        CreditCard creditCard = this.updateCreditCard(customer.getCreditCard());
        customer.setCreditCard(creditCard);

        return customerRepository.save(customer);
    }

    private CreditCard updateCreditCard(CreditCard creditCard) {
        if (creditCard == null) {
            return null;
        }

        creditCard.setLast4FromCardNumber();

        String encriptedNumber = creditCard.getEncryptedNumber();
        if (checkIfFieldExist(creditCard.getCardNumber()) &&
                checkIfFieldExist(creditCard.getSecurityCode())) {
            String cardNumberSecurityCode = creditCard.getCardNumber() + creditCard.getSecurityCode();
            try {
                encriptedNumber = CardEncryptionUtil.encrypt(cardNumberSecurityCode);
            } catch (Exception e) {
                System.out.println(e);
            }

            creditCard.setEncryptedNumber(encriptedNumber);
        }
        creditCard.clearSensitiveInfo();

        return creditCard;
    }

    private Address updateAddress(Address address) {
        if (address == null) {
            return null;
        }

        return address;
    }

    private boolean checkIfFieldExist(String fieldValue) {
        return (fieldValue != null && !fieldValue.isBlank());
    }
}
