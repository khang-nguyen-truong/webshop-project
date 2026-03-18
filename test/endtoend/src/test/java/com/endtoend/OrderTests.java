package com.endtoend;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.notNullValue;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

public class OrderTests extends AuthenticationTests {
    @Test
    public void testGetOrderList() {
        given()
                .contentType("application/json")
                .header("Authorization", "Bearer " + getBearerToken())

                .when()
                .get("/orders")

                .then()
                .statusCode(200)
                .body("size()", greaterThanOrEqualTo(0))
                .body("id", everyItem(notNullValue()));
    }

    @Test
    public void testPlaceOrder() {
        String cartPayload = """
                {
                    "shippingCompany": "USPS",
                    "address": {
                        "line1":"1000 4th Street",
                        "line":"",
                        "city":"Fairfield",
                        "state":"Iowa",
                        "postCode":"52557",
                        "country":"USA"
                    },
                    "creditCard": {
                        "cardHolderName": "Khang",
                        "expMonth": "03",
                        "expYear": "2030"
                    },
                    "details": [
                        {
                            "productId": "1",
                            "name": "Acer Swift 3",
                            "quantity": 2,
                            "price": 699.99
                        }
                    ]
                }
                """;

        String orderId = given()
                .contentType("application/json")
                .header("Authorization", "Bearer " + getBearerToken())
                .body(cartPayload)

                .when()
                .post("/orders")

                .then()
                .statusCode(200)
                .body("id", notNullValue())
                .body("shippingCompany", equalTo("USPS"))
                .body("totalPrice", equalTo(1399.98f))

                .extract()
                .path("id");

        given()
                .contentType("application/json")
                .header("Authorization", "Bearer " + getBearerToken())

                .when()
                .delete("/orders/" + orderId)

                .then()
                .statusCode(200)
                .body(equalTo("Order deleted"));
    }

}
