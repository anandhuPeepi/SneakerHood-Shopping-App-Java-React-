package PPs.ShoppingApp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class StorefrontController {

    @GetMapping({
            "/cart",
            "/login",
            "/register",
            "/orders",
            "/add_product",
            "/product",
            "/product/{id}",
            "/product/update/{id}"
    })
    public String storefront() {
        return "forward:/index.html";
    }
}