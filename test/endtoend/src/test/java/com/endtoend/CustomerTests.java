package com.endtoend;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.notNullValue;

import org.junit.jupiter.api.Test;

public class CustomerTests extends AuthenticationTests {

    @Test
    public void testGetCustomerFail() {
        given()
                .contentType("application/json")

                .when()
                .get("/customer")

                .then()
                .statusCode(400);
    }

    @Test
    public void testGetCustomerSucess() {
        given()
                .header("Authorization", "Bearer " + getBearerToken())
                .contentType("application/json")

                .when()
                .get("/customer")

                .then()
                .statusCode(200)
                .body("id", notNullValue());
    }

}
