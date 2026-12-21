package PPs.ShoppingApp.service;

import PPs.ShoppingApp.Dto.OrderRequest;
import PPs.ShoppingApp.exception.OutOfStockException;
import PPs.ShoppingApp.exception.ProductNotFoundException;
import PPs.ShoppingApp.model.CustomerOrder;
import PPs.ShoppingApp.model.OrderItem;
import PPs.ShoppingApp.model.Product;
import PPs.ShoppingApp.repo.OrderRepo;
import PPs.ShoppingApp.repo.ProductRepo;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepo orderRepo;
    private final ProductRepo productRepo;

    public OrderService(OrderRepo orderRepo, ProductRepo productRepo) {
        this.orderRepo = orderRepo;
        this.productRepo = productRepo;
    }

    @Transactional
    public CustomerOrder placeOrder(String username, OrderRequest request) {
        CustomerOrder order = new CustomerOrder();
        order.setUsername(username);
        order.setCreatedAt(LocalDateTime.now());

        BigDecimal total = BigDecimal.ZERO;

        for (OrderRequest.Line line : request.items()) {
            Product product = productRepo.findById(line.productId())
                    .orElseThrow(() -> new ProductNotFoundException(line.productId()));

            int inStock = product.isProductAvailable() ? product.getStockQuantity() : 0;
            if (line.quantity() > inStock) {
                throw new OutOfStockException(product.getName(), inStock);
            }

            int newStock = product.getStockQuantity() - line.quantity();
            product.setStockQuantity(newStock);
            if (newStock == 0) {
                product.setProductAvailable(false);
            }

            OrderItem item = new OrderItem();
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setUnitPrice(product.getPrice());
            item.setQuantity(line.quantity());
            order.getItems().add(item);

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(line.quantity()));
            total = total.add(lineTotal);
        }

        order.setTotal(total);
        return orderRepo.save(order);
    }

    public List<CustomerOrder> getMyOrders(String username) {
        return orderRepo.findByUsernameOrderByCreatedAtDesc(username);
    }
}