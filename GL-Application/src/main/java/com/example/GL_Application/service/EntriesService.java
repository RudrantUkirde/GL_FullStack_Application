package com.example.GL_Application.service;


import com.example.GL_Application.dto.EntryDto;
import com.example.GL_Application.dto.EntryResponseDto;
import com.example.GL_Application.entity.Entries;
import com.example.GL_Application.entity.User;
import com.example.GL_Application.repository.EntriesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class EntriesService {

    private final EntriesRepository entriesRepository;
    private final AsyncCloudinaryUpload asyncCloudinaryUpload;

    public void createEntry(EntryDto entryDto, MultipartFile[] images, User user) throws IOException {

        Entries newEntry= Entries.builder()
                .carNumberPlate(entryDto.getCarNumberPlate())
                .entryDateTime(LocalDateTime.now())
                .fuelQuantity(entryDto.getFuelQuantity())
                .totalCost(entryDto.getTotalCost())
                .fuelType(entryDto.getFuelType())
                .user(user)
                .build();
        entriesRepository.save(newEntry);

        List<byte[]> imageBytesList = Arrays.stream(images)
                .map(file -> {
                    try {
                        return file.getBytes();
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }).toList();

        List<String> filenames = Arrays.stream(images)
                .map(MultipartFile::getOriginalFilename)
                .toList();

        asyncCloudinaryUpload.uploadImagesAsync(newEntry.getId(),imageBytesList,filenames);
        return;
    }

    public Entries getEntryById(Long entryId){
        Optional<Entries> opEntry=entriesRepository.findById(entryId);
        if(opEntry.isEmpty()){
            throw new UsernameNotFoundException("No entry found with current Id!!");
        }
        return opEntry.get();
    }

    public Page<EntryResponseDto> getAllEntries(Pageable pageable){
        Page<Entries> listPage= entriesRepository.findAll(pageable);

        Page<EntryResponseDto> dtoPage = listPage.map(entry -> new EntryResponseDto(
                entry.getId(),
                entry.getCarNumberPlate(),
                entry.getEntryDateTime(),
                entry.getFuelQuantity(),
                entry.getTotalCost(),
                entry.getFuelType(), // or just entry.getFuelType() if it's already a string
                entry.getImageUrls(),
                entry.getUser().getUsername()
        ));

        return dtoPage;
    }

}
