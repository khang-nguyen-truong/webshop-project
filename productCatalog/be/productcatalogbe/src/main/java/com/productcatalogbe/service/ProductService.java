package com.productcatalogbe.service;

import java.io.File;
import java.util.Arrays;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.productcatalogbe.model.Product;
import com.productcatalogbe.repository.ProductRepository;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    @Autowired
    private AiService aiService;

    @Autowired
    private DocumentService documentService;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> listProducts() {
        return productRepository.findAll();
    }

    public List<Product> listProductsByIds(String ids) {
        List<String> iterator = Arrays.asList(ids.split(","));

        return productRepository.findAllById(iterator);
    }

    public List<Product> searchProducts(String query) {
        String vectorLiteral = aiService.getVectorLiteral(query);

        return productRepository.findSimilar(vectorLiteral);
    }

    public Product getProductById(String id) {
        return productRepository.findById(id).orElse(null);
    }

    public String askProductById(Long id, String query) {
        return documentService.ask(id, query);
    }

    public Product createProduct(Product productData) {
        Product createdProduct = productRepository.save(productData);

        String productText = productData.getTextForEmbedding();
        String vectorLiteral = aiService.getVectorLiteral(productText);
        productRepository.updateEmbedding(createdProduct.getId(), vectorLiteral);

        return createdProduct;
    }

    public Product updateProduct(String id, Product productData) {
        Product updatingProduct = getProductById(id);

        if (updatingProduct == null) {
            return null;
        }

        productData.setId(updatingProduct.getId());
        Product updatedProduct = productRepository.save(productData);

        String productText = productData.getTextForEmbedding();
        String vectorLiteral = aiService.getVectorLiteral(productText);
        productRepository.updateEmbedding(updatedProduct.getId(), vectorLiteral);

        return updatedProduct;
    }

    public void updateDocument(Long id, File pdfFile) {
        Product updatingProduct = getProductById(id + "");

        if (updatingProduct != null) {
            documentService.updateDocument(id, pdfFile);
        }
    }

    public void deleteDocumentsByProductId(Long id) {
        Product updatingProduct = getProductById(id + "");

        if (updatingProduct != null) {
            documentService.deleteDocumentsByProductId(id);
        }
    }

    public Product deleteProductById(String id) {
        Product deletingProduct = getProductById(id);

        if (deletingProduct == null) {
            return null;
        }

        productRepository.deleteById(id);

        return deletingProduct;
    }

}