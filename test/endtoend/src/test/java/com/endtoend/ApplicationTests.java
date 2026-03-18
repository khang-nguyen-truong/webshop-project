package com.endtoend;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import io.restassured.RestAssured;
import io.restassured.parsing.Parser;

@SpringBootTest
class ApplicationTests {

	private int port = 8080;

	ApplicationTests() {
		RestAssured.baseURI = "http://localhost";
		RestAssured.port = port;
		RestAssured.registerParser("text/plain", Parser.JSON);
	}

	@Test
	void contextLoads() {
	}

	@Test
	public void testApi() {
		given()
				.when()
				.get("")

				.then()
				.statusCode(200)
				.body(equalTo("Welcome Webshop"));
	}
}
