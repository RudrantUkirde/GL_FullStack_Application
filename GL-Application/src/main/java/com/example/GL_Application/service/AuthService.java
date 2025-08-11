package com.example.GL_Application.service;

import com.example.GL_Application.Utils.JwtUtils;
import com.example.GL_Application.dto.LoginRequestDto;
import com.example.GL_Application.dto.LoginResponseDto;
import com.example.GL_Application.dto.SignupRequestDto;
import com.example.GL_Application.dto.UserDto;
import com.example.GL_Application.entity.User;
import com.example.GL_Application.enums.UserRole;
import com.example.GL_Application.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;


@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final AuthenticationManager authenticationManager;

    private final UserService userService;

    private final JwtUtils jwtUtils;

    //SignUp User method
    public UserDto signupUser(SignupRequestDto signupRequestDto) {

        User user =new User();
        user.setUsername(signupRequestDto.getUsername());
        user.setEmail(signupRequestDto.getEmail());
        user.setPassword(new BCryptPasswordEncoder().encode(signupRequestDto.getPassword()));
        user.setUserRole(UserRole.USER);
        user.setEnabled(true);
        return userRepository.save(user).getUserDto();

    }

    //Login Function
    public LoginResponseDto login(LoginRequestDto loginRequestDto){

        User user=userRepository.findByEmail(loginRequestDto.getEmail())
                .orElseThrow( () -> new UsernameNotFoundException("User not found,Please Register!!"));

        try{
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequestDto.getEmail(),
                            loginRequestDto.getPassword()));

        }catch (BadCredentialsException e){
            throw new BadCredentialsException("Incorrect Username Password");
        }

        final UserDetails userDetails=userService.userDetailsService().loadUserByUsername(loginRequestDto.getEmail());

        final String jwtToken=jwtUtils.generateToken(userDetails);

        LoginResponseDto loginResponseDto=new LoginResponseDto();

        loginResponseDto.setUserId(user.getId());
        loginResponseDto.setJwt(jwtToken);
        loginResponseDto.setUserRole(user.getUserRole());

        return loginResponseDto;

    }

    //User already present or not
    public Boolean verifyUserWithEmail(String email) {
        return userRepository.findFirstByEmail(email).isPresent();
    }
}
