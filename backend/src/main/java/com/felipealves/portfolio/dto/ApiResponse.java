package com.felipealves.portfolio.dto;

/**
 * Formato padronizado de resposta para os endpoints de escrita da API,
 * consumido pelo frontend em lib/api.ts.
 */
public record ApiResponse(boolean success, String message) {

    public static ApiResponse ok(String message) {
        return new ApiResponse(true, message);
    }

    public static ApiResponse error(String message) {
        return new ApiResponse(false, message);
    }
}
