package com.productcatalogbe;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("com.productcatalogbe.model")
@EnableJpaRepositories("com.productcatalogbe.repository")
public class ProductcatalogbeApplication {
	public static void main(String[] args) {
		SpringApplication.run(ProductcatalogbeApplication.class, args);
	}

}
