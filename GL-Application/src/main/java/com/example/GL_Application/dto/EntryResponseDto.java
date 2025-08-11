package com.example.GL_Application.dto;

import com.example.GL_Application.enums.FuelType;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class EntryResponseDto {

    private Long id;

    private String carNumberPlate;

    private LocalDateTime entryDateTime;

    private Double fuelQuantity;

    private Double totalCost;

    private FuelType fuelType;

    private List<String> imageUrls;

    private String username;

    // Constructor
    public EntryResponseDto(Long id, String carNumberPlate, LocalDateTime entryDateTime,
                            Double fuelQuantity, Double totalCost, FuelType fuelType,
                            List<String> imageUrls, String username) {
        this.id=id;
        this.carNumberPlate = carNumberPlate;
        this.entryDateTime = entryDateTime;
        this.fuelQuantity = fuelQuantity;
        this.totalCost = totalCost;
        this.fuelType = fuelType;
        this.imageUrls = imageUrls;
        this.username = username;
    }
}
