package com.example.GL_Application.service;


import com.example.GL_Application.entity.Entries;
import com.example.GL_Application.repository.EntriesRepository;
import com.example.GL_Application.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AsyncCloudinaryUpload {

    private final CloudinaryService cloudinaryService;
    private final EntriesRepository entriesRepository;
    private final UserRepository userRepository;

    @Async
    public void uploadImagesAsync(Long entryId,List<byte[]> imageBytesList, List<String> filenames) {
        Entries existingEntry = entriesRepository.findById(entryId)
                .orElseThrow(() -> new RuntimeException("Entry not found"));

        List<String> imageUrls = new ArrayList<>();
        for (int i = 0; i < imageBytesList.size(); i++) {
            try {
                String url = cloudinaryService.uploadFile(imageBytesList.get(i), filenames.get(i));
                imageUrls.add(url);
            } catch (IOException e) {
                throw new RuntimeException("Failed to upload to Cloudinary");
            }
        }
        existingEntry.setImageUrls(imageUrls);
        entriesRepository.save(existingEntry);
    }

}
