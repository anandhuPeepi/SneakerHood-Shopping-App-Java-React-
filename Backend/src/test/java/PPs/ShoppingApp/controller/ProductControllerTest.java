package PPs.ShoppingApp.controller;
import PPs.ShoppingApp.model.Product;
import PPs.ShoppingApp.repo.ProductRepo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import static org.junit.jupiter.api.Assertions.assertFalse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.security.test.context.support.WithMockUser;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;


    @Autowired
    private ProductRepo productRepo;

    @Test
    void anyoneCanListProducts() throws Exception {
        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());
    }
    @Test
    void guestCannotDeleteProduct() throws Exception {
        mockMvc.perform(delete("/api/product/1"))
                .andExpect(status().isUnauthorized()); // no one can delete a product if its admin
    }
    @Test
    @WithMockUser(roles = "USER")
    void normalUserCannotDeleteProduct() throws Exception {
        mockMvc.perform(delete("/api/product/1"))
                .andExpect(status().isForbidden());
    }
    @Test
    @WithMockUser(roles = "ADMIN")
    void adminCanDeleteProduct() throws Exception {
        Product product = new Product();
        product.setName("Test Sneaker");
        product.setBrand("TestBrand");
        product.setCategory("Running");                   // send DELETE /api/product/{that id} as a fake ADMIN.
        Product saved = productRepo.save(product);

        mockMvc.perform(delete("/api/product/" + saved.getId()))
                .andExpect(status().isNoContent());

        assertFalse(productRepo.existsById(saved.getId()));
    }
}