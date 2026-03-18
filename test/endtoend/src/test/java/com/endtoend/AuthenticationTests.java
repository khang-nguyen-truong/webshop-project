package com.endtoend;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.notNullValue;

import org.junit.jupiter.api.Test;

public class AuthenticationTests extends ApplicationTests {

    private String bearerToken;

    AuthenticationTests() {
        String loginPayload = """
                {
                    "username": "khang",
                    "password": "truong"
                }
                """;

        bearerToken = given()
                .contentType("application/json")
                .body(loginPayload)

                .when()
                .post("/authentication/login")

                .then()
                .statusCode(200)
                .extract()
                .path("token");
        ;
    }

    public String getBearerToken() {
        return bearerToken;
    }

    public void setBearerToken(String bearerToken) {
        this.bearerToken = bearerToken;
    }

    @Test
    public void testLoginFail() {
        String loginPayload = """
                {
                    "username": "username",
                    "password": "password"
                }
                """;

        given()
                .contentType("application/json")
                .body(loginPayload)

                .when()
                .post("/authentication/login")

                .then()
                .statusCode(401);

    }

    @Test
    public void testLoginSuccess() {
        String loginPayload = """
                {
                    "username": "khang",
                    "password": "truong"
                }
                """;

        given()
                .contentType("application/json")
                .body(loginPayload)

                .when()
                .post("/authentication/login")

                .then()
                .statusCode(200)
                .body("token", notNullValue());
        ;
    }
}
