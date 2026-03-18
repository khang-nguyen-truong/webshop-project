package com.webshopbe.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.webshopbe.model.Order;
import com.webshopbe.repository.OrderRepository;

@Service
public class OrderService {
    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> listOrders(String customerId) {
        List<Order> orders = orderRepository.findAllByCustomerId(customerId);
        return orders;
    }

    public Order getOrderById(String orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);

        return order;
    }

    public Order placeOrder(String customerId, Order order) {
        order.setCustomerId(customerId);
        order.setDate(LocalDateTime.now());
        order.setTotalPrice(order.calculateTotalPrice());

        Order newOrder = orderRepository.save(order);

        return newOrder;
    }

    public String deleteOrder(String customerId, String orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);

        if (order == null || !order.getCustomerId().equals(customerId)) {
            return "Order not found";
        }

        orderRepository.deleteById(orderId);

        return "Order deleted";
    }
}
