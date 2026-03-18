package com.productwebui;

import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class AuthenticationTests extends ApplicationTests {

    private String routeBaseUrl;

    AuthenticationTests() {
        routeBaseUrl = getBaseUrl() + "/login";
    }

    @Test
    public void testLoginFail() {
        WebDriver driver = this.getDriver();

        driver.get(routeBaseUrl);

        driver.findElement(By.id("username")).sendKeys("username");
        driver.findElement(By.id("password")).sendKeys("password");

        driver.findElement(By.id("loginBtn")).click();

        // has invalid message
        String error = driver.findElement(By.id("errorMsg")).getText();
        assertTrue(error.contains("Invalid"));
    }

    @Test
    public void testLoginSucess() {
        WebDriver driver = this.getDriver();

        driver.get(routeBaseUrl);

        driver.findElement(By.id("username")).sendKeys("admin");
        driver.findElement(By.id("password")).sendKeys("admin");

        driver.findElement(By.id("loginBtn")).click();

        // reroute to products page
        String currentUrl = driver.getCurrentUrl();
        assertTrue(currentUrl.contains("products"));
    }
}
