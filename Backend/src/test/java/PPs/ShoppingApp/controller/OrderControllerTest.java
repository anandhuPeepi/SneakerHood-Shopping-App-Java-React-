package PPs.ShoppingApp.controller;

import PPs.ShoppingApp.model.Product;
import PPs.ShoppingApp.repo.ProductRepo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class OrderControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProductRepo productRepo;

    // Helper: save a product with a price and a stock, return it
    private Product saveProduct(String name, String price, int stock) {
        Product product = new Product();
        product.setName(name);
        product.setPrice(new BigDecimal(price));
        product.setStockQuantity(stock);
        product.setProductAvailable(true);
        return productRepo.save(product);
    }

    // Helper: build the JSON body for one cart line
    private String orderJson(int productId, int quantity) {
        return "{\"items\":[{\"productId\":" + productId + ",\"quantity\":" + quantity + "}]}";
    }

    @Test
    void guestCannotPlaceOrder() throws Exception {
        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson(1, 1)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(username = "anna", roles = "USER")
    void userCanPlaceOrderAndStockGoesDown() throws Exception {
        Product shoe = saveProduct("Order Test Shoe", "50.00", 5);

        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson(shoe.getId(), 2)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.username").value("anna"))
                .andExpect(jsonPath("$.total").value(100.00))
                .andExpect(jsonPath("$.items[0].quantity").value(2));

        Product after = productRepo.findById(shoe.getId()).orElseThrow();
        assertEquals(3, after.getStockQuantity());
    }

    @Test
    @WithMockUser(username = "ben", roles = "USER")
    void tooManyGivesConflictAndStockIsUnchanged() throws Exception {
        Product shoe = saveProduct("Rare Shoe", "80.00", 1);

        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson(shoe.getId(), 5)))
                .andExpect(status().isConflict());

        Product after = productRepo.findById(shoe.getId()).orElseThrow();
        assertEquals(1, after.getStockQuantity());
    }

    @Test
    @WithMockUser(username = "carl", roles = "USER")
    void emptyCartGivesBadRequest() throws Exception {
        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"items\":[]}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(username = "dana", roles = "USER")
    void myOrdersShowsOnlyMyOwnOrders() throws Exception {
        Product shoe = saveProduct("My Orders Shoe", "10.00", 10);

        mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson(shoe.getId(), 1)))
                .andExpect(status().isCreated());

        mockMvc.perform(get("/api/orders/my"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].username").value("dana"));
    }
}
