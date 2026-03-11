package com.productcatalogbe.utils;

import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DbJdbcUtils {

    private final JdbcTemplate jdbcTemplate;

    public DbJdbcUtils(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Map<String, Object>> query(String sql) {
        return jdbcTemplate.queryForList(sql);
    }

    public void execute(String sql) {
        jdbcTemplate.execute(sql);
    }
}