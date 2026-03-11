package com.productcatalogbe.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.productcatalogbe.model.Product;

import jakarta.transaction.Transactional;

public interface ProductRepository extends JpaRepository<Product, String> {
    @Query(value = """
            SELECT *
            FROM products
            WHERE (embedding <=> CAST(:vectorLiteral AS vector)) < 0.2
            ORDER BY 1 - (embedding <=> CAST(:vectorLiteral AS vector)) DESC
            LIMIT 5
            """, nativeQuery = true)
    List<Product> findSimilar(@Param("vectorLiteral") String vectorLiteral);

    @Modifying
    @Transactional
    @Query(value = "UPDATE products SET embedding = CAST(:vectorLiteral AS vector) WHERE id = :id", nativeQuery = true)
    void updateEmbedding(@Param("id") Long id, @Param("vectorLiteral") String vectorLiteral);

}
