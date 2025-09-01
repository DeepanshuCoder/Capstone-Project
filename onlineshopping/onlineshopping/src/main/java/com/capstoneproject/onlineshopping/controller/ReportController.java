package com.capstoneproject.onlineshopping.controller;

import com.capstoneproject.onlineshopping.entity.Order;
import com.capstoneproject.onlineshopping.entity.Payment;
import com.capstoneproject.onlineshopping.entity.Product;
import com.capstoneproject.onlineshopping.service.ReportService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/reports") // ✅ Changed to /api/reports to match PDF base path style
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    // ✅ Admin: Get all orders report
    @GetMapping("/orders")
    public List<Order> getOrdersReport() {
        return reportService.getAllOrdersReport();
    }

    // ✅ Admin: Get all payments report
    @GetMapping("/payments")
    public List<Payment> getPaymentsReport() {
        return reportService.getAllPaymentsReport();
    }

    // ✅ Admin: Get product stock report
    @GetMapping("/products/stock")
    public ResponseEntity<List<Product>> getProductStockReport() {
        return ResponseEntity.ok(reportService.getProductStockReport());
    }

    // Optional: Count successful payments in a date range
    @GetMapping("/payments/success")
    public ResponseEntity<Long> countSuccessfulPayments(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return ResponseEntity.ok(reportService.countSuccessfulPaymentsBetween(start, end));
    }

    // Optional: Count failed payments in a date range
    @GetMapping("/payments/failed")
    public ResponseEntity<Long> countFailedPayments(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return ResponseEntity.ok(reportService.countFailedPaymentsBetween(start, end));
    }
}
