package com.productcatalogbe.controller.products;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.productcatalogbe.model.Product;
import com.productcatalogbe.service.ProductService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public List<Product> listProducts(@RequestParam(required = false) String ids) {
        if (ids == null) {
            return productService.listProducts();

        } else {
            return productService.listProductsByIds(ids);
        }
    }

    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam(required = false) String query) {
        return productService.searchProducts(query);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable String id) {
        Product product = productService.getProductById(id);
        return product != null ? ResponseEntity.ok(product) : ResponseEntity.notFound().build();
    }

    @GetMapping("/{id}/ask")
    public ResponseEntity<String> askProductById(
            @PathVariable Long id,
            @RequestParam(required = false) String query) {
        String response = productService.askProductById(id, query);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        productService.createProduct(product);
        return product;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable String id, @RequestBody Product updated) {
        Product successProduct = productService.updateProduct(id, updated);
        return successProduct != null ? ResponseEntity.ok(successProduct) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/document")
    public ResponseEntity<String> uploadProductDocument(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) throws IOException {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is empty");
        }

        Path uploadPath = Paths.get("uploads");
        Files.createDirectories(uploadPath);

        String filename = id + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        productService.updateDocument(id, filePath.toFile());

        if (Files.exists(filePath)) {
            Files.delete(filePath);
        }

        return ResponseEntity.ok("File uploaded successfully: " + filename);
    }

    @DeleteMapping("/{id}/document")
    public ResponseEntity<String> deleteProductDocument(@PathVariable Long id) {

        productService.deleteDocumentsByProductId(id);

        return ResponseEntity.ok("Files deleted successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Product> deleteProduct(@PathVariable String id) {
        Product successProduct = productService.deleteProductById(id);
        return successProduct != null ? ResponseEntity.ok(successProduct) : ResponseEntity.notFound().build();
    }
}