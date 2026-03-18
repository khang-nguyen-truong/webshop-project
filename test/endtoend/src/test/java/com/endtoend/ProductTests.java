package com.endtoend;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.notNullValue;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

public class ProductTests extends AuthenticationTests {

    @Test
    public void testGetProductList() {
        given()
                .contentType("application/json")
                .header("Authorization", "Bearer " + getBearerToken())

                .when()
                .get("/products")

                .then()
                .statusCode(200)
                .body("size()", greaterThanOrEqualTo(0))
                .body("id", everyItem(notNullValue()))
                .body("name", everyItem(notNullValue()));
    }

    @Test
    public void testGetProductDetails() {
        given()
                .contentType("application/json")
                .header("Authorization", "Bearer " + getBearerToken())

                .when()
                .get("/products/1")

                .then()
                .statusCode(200)
                .body("id", equalTo(1))
                .body("name", equalTo("Acer Swift 3"));
    }

}
