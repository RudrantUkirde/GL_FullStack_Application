package com.example.GL_Application.config;


import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CloudinaryConfig {

    @Bean
    public Cloudinary cloudinary() {
        return new Cloudinary(ObjectUtils.asMap(
                "cloud_name", "remcloudnew",
                "api_key", "138647284495959",
                "api_secret", "ccOGaCII4cew_ZGmyEVn5ItYHIw",
                "secure",true));
    }
}
