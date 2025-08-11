package com.example.GL_Application.dto;

import com.example.GL_Application.enums.FuelType;
import lombok.Data;

@Data
public class EntryDto {

    private String carNumberPlate;

    private Double fuelQuantity;

    private Double totalCost;

    private FuelType fuelType;
}
