package com.productwebui;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.springframework.boot.test.context.SpringBootTest;

import io.github.bonigarcia.wdm.WebDriverManager;

@SpringBootTest
class ApplicationTests {

    private WebDriver driver;
    private String baseUrl;

    ApplicationTests() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");

        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver(options);

        baseUrl = "http://localhost:5173";
    }

    public WebDriver getDriver() {
        return driver;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    @AfterEach
    void teardown() {
        WebDriver driver = this.getDriver();

        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    void contextLoads() {
    }
}
