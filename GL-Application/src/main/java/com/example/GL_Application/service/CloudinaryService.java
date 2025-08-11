package com.example.GL_Application.service;

import com.cloudinary.Cloudinary;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CloudinaryService {

    private final Cloudinary cloudinary;

    public String uploadFile(byte[] fileBytes, String filename) throws IOException {
        Map uploadResult = cloudinary.uploader().upload(fileBytes, Map.of("folder","GL_Application"));
        return (String) uploadResult.get("url");
    }

}
