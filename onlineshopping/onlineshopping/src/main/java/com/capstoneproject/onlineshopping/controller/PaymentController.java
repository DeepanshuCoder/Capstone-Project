package com.capstoneproject.onlineshopping.controller;

import com.capstoneproject.onlineshopping.dto.PaymentRequest;
import com.capstoneproject.onlineshopping.entity.Payment;
import com.capstoneproject.onlineshopping.entity.User;
import com.capstoneproject.onlineshopping.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments") // final path = /api/payments
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // ✅ PDF + frontend aligned
    @PostMapping
    public ResponseEntity<Payment> processPayment(@RequestBody PaymentRequest request) {
        return ResponseEntity.ok(
                paymentService.processPayment(request.getOrderId(), request.getPaymentStatus())
        );
    }

    // ✅ Customer views their own payments
    @GetMapping("/my")
    public List<Payment> getUserPayments(@AuthenticationPrincipal User user) {
        return paymentService.getUserPayments(user);
    }

    // ✅ Admin views all payments
    @GetMapping("/all")
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }
}
