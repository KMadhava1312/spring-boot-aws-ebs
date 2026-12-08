package com.techexplorer.practice.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(MedicineNotFoundException.class)
	public ResponseEntity<Map<String, Object>> handleMedicineNotFound(MedicineNotFoundException exception) {

		Map<String, Object> errorResponse = new LinkedHashMap<>();

		errorResponse.put("timestamp", LocalDateTime.now());
		errorResponse.put("status", 404);
		errorResponse.put("error", "Not Found");
		errorResponse.put("message", exception.getMessage());

		return new ResponseEntity<>(errorResponse, HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleGeneralException(Exception exception) {

		Map<String, Object> errorResponse = new LinkedHashMap<>();
		errorResponse.put("timestamp", LocalDateTime.now());
		errorResponse.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
		errorResponse.put("error", "Internal Server Error");
		errorResponse.put("message", "Something went wrong");

		return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}
