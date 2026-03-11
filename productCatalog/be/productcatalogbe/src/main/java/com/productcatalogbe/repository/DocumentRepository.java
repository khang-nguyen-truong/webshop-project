package com.productcatalogbe.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.productcatalogbe.model.Document;

import jakarta.transaction.Transactional;

public interface DocumentRepository extends JpaRepository<Document, String> {
    @Query(value = """
            SELECT *
            FROM documents
            WHERE
                product_id = :productId
                AND (embedding <=> CAST(:vectorLiteral AS vector)) < 0.5
            ORDER BY 1 - (embedding <=> CAST(:vectorLiteral AS vector)) DESC
            LIMIT 5
            """, nativeQuery = true)
    List<Document> findSimilar(
            @Param("productId") Long productId,
            @Param("vectorLiteral") String vectorLiteral);

    @Modifying
    @Transactional
    @Query(value = "UPDATE documents SET embedding = CAST(:vectorLiteral AS vector) WHERE id = :id", nativeQuery = true)
    void updateEmbedding(@Param("id") Long id, @Param("vectorLiteral") String vectorLiteral);

    @Modifying
    @Transactional
    @Query(value = "DELETE FROM documents WHERE product_id = :productId", nativeQuery = true)
    void deleteByProductId(@Param("productId") Long productId);
}
