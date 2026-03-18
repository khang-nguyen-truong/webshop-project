package com.webshopbe.gateway;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class ProductGateway {
    private final WebClient webClient;

    @Value("${external.api.base-url}")
    private String baseUrl;

    public ProductGateway(WebClient webClient) {
        this.webClient = webClient;
    }

    public String listProducts() {
        String uri = baseUrl + "/products";

        return webClient
                .get()
                .uri(uri)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }

    public String listProductsByIds(String ids) {
        String uri = baseUrl + "/products?ids=" + ids;

        return webClient
                .get()
                .uri(uri)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }

    public String searchProducts(String query) {
        String uri = baseUrl + "/products/search?query=" + query;

        return webClient
                .get()
                .uri(uri)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }

    public String getProductById(String id) {
        String uri = baseUrl + "/products/" + id;

        return webClient
                .get()
                .uri(uri)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }

    public String askProductById(String id, String query) {
        String uri = baseUrl + "/products/" + id + "/ask?query=" + query;

        return webClient
                .get()
                .uri(uri)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }
}
