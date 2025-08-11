package com.example.GL_Application.controller;


import com.example.GL_Application.dto.LoginRequestDto;
import com.example.GL_Application.dto.LoginResponseDto;
import com.example.GL_Application.dto.SignupRequestDto;
import com.example.GL_Application.dto.UserDto;
import com.example.GL_Application.repository.UserRepository;
import com.example.GL_Application.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    private final UserRepository userRepository;

    private final AuthenticationManager authenticationManager;

    @PostMapping("/signup")
    public ResponseEntity<?> signUp(@RequestBody SignupRequestDto signupRequestDto){

        if(authService.verifyUserWithEmail(signupRequestDto.getEmail())){
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body("User Already Exist with this email");
        }

        UserDto createdUserDto=authService.signupUser(signupRequestDto);

        if(createdUserDto == null){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User Not Created");
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(createdUserDto);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto loginRequestDto){
        try{
            LoginResponseDto response=authService.login(loginRequestDto);
            return ResponseEntity.status(HttpStatus.ACCEPTED).body(response);
        }catch (UsernameNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found,Please register");
        }catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.NOT_ACCEPTABLE).body("Incorrect Username or Password");
        }
    }

    @GetMapping("/me")
    public Map<String, Object> me(Principal principal) {
        // principal.getName() is usually the username/email depending on how you issued the token
        return Map.of("email", principal.getName());
    }



}
