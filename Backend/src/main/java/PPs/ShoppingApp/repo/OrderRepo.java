package PPs.ShoppingApp.repo;

import PPs.ShoppingApp.model.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepo extends JpaRepository<CustomerOrder, Long> {

    List<CustomerOrder> findByUsernameOrderByCreatedAtDesc(String username);
}