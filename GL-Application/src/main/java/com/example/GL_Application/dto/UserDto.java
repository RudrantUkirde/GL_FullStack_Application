package com.example.GL_Application.dto;

import com.example.GL_Application.enums.UserRole;
import lombok.Data;

@Data
public class UserDto {

    private Long id;

    private String username;

    private String email;

    private UserRole userRole;
}
