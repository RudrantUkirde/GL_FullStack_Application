package com.example.GL_Application.dto;


import com.example.GL_Application.enums.UserRole;
import lombok.Data;

@Data
public class LoginResponseDto {

    private Long userId;

    private String jwt;

    private UserRole userRole;
}
