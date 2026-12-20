package PPs.ShoppingApp.Dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record OrderRequest(
        @NotEmpty(message = "Cart is empty")
        List<@Valid Line> items
) {
    public record Line(
            int productId,
            @Min(value = 1, message = "Quantity must be at least 1")
            int quantity
    ) {}
}