package com.capstoneproject.onlineshopping.controller;

import com.capstoneproject.onlineshopping.dto.CartRequest;
import com.capstoneproject.onlineshopping.entity.CartItem;
import com.capstoneproject.onlineshopping.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")   // ✅ Correct, because context-path=/api
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // ✅ POST /api/cart → Add item to cart
    @PostMapping
    public ResponseEntity<CartItem> addToCart(@RequestBody CartRequest request) {
        return ResponseEntity.ok(
            cartService.addToCart(request.getUserId(), request.getProductId(), request.getQuantity())
        );
    }

    // ✅ GET /api/cart/{userId} → View user’s cart
    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItem>> getCartByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(cartService.getUserCart(userId));
    }

    // ✅ DELETE /api/cart/{id} → Remove product from cart
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.noContent().build();
    }
}
