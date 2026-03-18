package com.productwebui;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class ProductTests extends ApplicationTests {

    private String routeBaseUrl;

    ProductTests() {
        routeBaseUrl = getBaseUrl() + "/products";

        WebDriver driver = getDriver();
        driver.get(getBaseUrl());

        // set login sessionStorage
        JavascriptExecutor js = (JavascriptExecutor) driver;
        js.executeScript("sessionStorage.setItem('LOGIN', 'true');");

        driver.navigate().refresh();
    }

    @Test
    public void testProductListPage() {
        WebDriver driver = this.getDriver();
        driver.get(routeBaseUrl);

        // has title
        String productListTitle = driver.findElement(By.id("productListTitle")).getText();
        assertTrue(productListTitle.contains("Products"));

        // wait up to 5 seconds for product rows to appear
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("productRow")));

        // has products list
        List<WebElement> products = driver.findElements(By.className("productRow"));
        assertFalse(products.isEmpty(), "Product list should not be empty");

        // products list has detail
        for (WebElement product : products) {
            String name = product.findElement(By.className("name")).getText();
            String price = product.findElement(By.className("price")).getText();

            assertNotNull(name);
            assertFalse(name.isEmpty());

            assertNotNull(price);
            assertFalse(price.isEmpty());
        }
    }

    @Test
    public void testNewProduct() {
        WebDriver driver = this.getDriver();
        driver.get(routeBaseUrl + "/new");

        driver.findElement(By.id("name")).sendKeys("New Product");
        driver.findElement(By.id("stock")).sendKeys("10");
        driver.findElement(By.id("price")).sendKeys("99.99");
        driver.findElement(By.id("description")).sendKeys("A descriptive product");
        driver.findElement(By.id("categories")).sendKeys("new\nproduct\ntest");

        driver.findElement(By.id("addBtn")).click();

        // wait until id show up
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        WebElement idField = wait.until(drive -> {
            WebElement element = drive.findElement(By.id("id"));
            String value = element.getAttribute("value"); // for input fields
            return (value != null && !value.isEmpty()) ? element : null;
        });
        String idValue = idField.getAttribute("value");
        assertNotNull(idValue);
        assertFalse(idValue.isEmpty());

        // delete afterward
        driver.get(routeBaseUrl + "/" + idValue);
        WebDriverWait waitShow = new WebDriverWait(driver, Duration.ofSeconds(5));
        waitShow.until(drive -> {
            WebElement element = drive.findElement(By.id("id"));
            String value = element.getAttribute("value"); // for input fields
            return (value != null && !value.isEmpty()) ? element : null;
        });
        driver.findElement(By.id("deleteBtn")).click();
        // wait until finish delete
        new WebDriverWait(driver, Duration.ofSeconds(5));
    }
}
