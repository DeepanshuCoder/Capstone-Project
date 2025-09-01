package com.capstoneproject.onlineshopping.controller;

import com.capstoneproject.onlineshopping.dto.OrderRequest;
import com.capstoneproject.onlineshopping.entity.Order;
import com.capstoneproject.onlineshopping.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")   // ✅ context-path=/api → final URL = /api/orders
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // ✅ Place order (PDF: POST /api/orders)
    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest request) {
        return ResponseEntity.ok(orderService.placeOrder(request.getUserId(), request.getAddress()));
    }

    // ✅ Get orders for a user (PDF: GET /api/orders/{userId})
    @GetMapping("/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderService.getUserOrders(userId);
    }

    // ✅ Get all orders (Admin) (PDF: GET /api/orders)
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    // ✅ Update order status (PDF-aligned: PUT /api/orders/{id})
    @PutMapping("/{orderId}")
    public ResponseEntity<Order> updateStatus(@PathVariable Long orderId,
                                              @RequestBody Map<String, String> request) {
        String statusValue = request.get("status");
        Order.Status status = Order.Status.valueOf(statusValue.toUpperCase());
        return ResponseEntity.ok(orderService.updateOrderStatus(orderId, status));
    }
}
