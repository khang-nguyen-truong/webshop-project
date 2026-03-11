package com.productcatalogbe.controller.databases;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.productcatalogbe.utils.DbJdbcUtils;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/databases")
public class DatabaseController {

    @Autowired
    private DbJdbcUtils dbJdbcUtils;

    @PostMapping("/query")
    public List<Map<String, Object>> query(@RequestBody String querySql) {
        return dbJdbcUtils.query(querySql);
    }

    @PostMapping("/execute")
    public String execute(@RequestBody String executeSql) {
        dbJdbcUtils.execute(executeSql);
        return "Sucess";
    }
}