package com.webshopbe.controller.orders;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.webshopbe.model.Order;
import com.webshopbe.service.OrderService;
import com.webshopbe.utils.JwtUtil;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @GetMapping
    public ResponseEntity<List<Order>> listOrders(@RequestHeader("Authorization") String authHeader) {
        String customerId = JwtUtil.extractIdFromAuthHeader(authHeader);
        List<Order> orders = orderService.listOrders(customerId);
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Order> getOrderById(@PathVariable String orderId) {
        Order order = orderService.getOrderById(orderId);

        return order != null
                ? ResponseEntity.ok(order)
                : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Order> placeOrder(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody Order order) {
        String customerId = JwtUtil.extractIdFromAuthHeader(authHeader);

        Order newOrder = orderService.placeOrder(customerId, order);

        return newOrder != null
                ? ResponseEntity.ok(newOrder)
                : ResponseEntity.badRequest().build();
    }

    @DeleteMapping("/{orderId}")
    public ResponseEntity<String> deleteOrder(
            @RequestHeader("Authorization") String authHeader,
            @PathVariable String orderId) {
        String customerId = JwtUtil.extractIdFromAuthHeader(authHeader);

        String responseMessage = orderService.deleteOrder(customerId, orderId);

        return ResponseEntity.ok(responseMessage);
    }

}
