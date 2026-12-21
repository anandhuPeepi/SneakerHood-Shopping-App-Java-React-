package PPs.ShoppingApp.controller;

import PPs.ShoppingApp.Dto.OrderRequest;
import PPs.ShoppingApp.model.CustomerOrder;
import PPs.ShoppingApp.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<CustomerOrder> placeOrder(@Valid @RequestBody OrderRequest request,
                                                    Principal principal) {
        CustomerOrder order = orderService.placeOrder(principal.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(order);
    }

    @GetMapping("/my")
    public List<CustomerOrder> myOrders(Principal principal) {
        return orderService.getMyOrders(principal.getName());
    }
}