package com.example.GL_Application.controller;

import com.example.GL_Application.dto.EntryDto;
import com.example.GL_Application.dto.EntryResponseDto;
import com.example.GL_Application.entity.Entries;
import com.example.GL_Application.entity.User;
import com.example.GL_Application.repository.UserRepository;
import com.example.GL_Application.service.EntriesService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;

@RestController
@RequestMapping("/entries")
@RequiredArgsConstructor
public class EntriesController {

    private final UserRepository userRepository;

    private final EntriesService entriesService;

    @PostMapping(value = "/newEntry",consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createEntry(@RequestPart("entry")String entryJson,
                                         @RequestPart("images")MultipartFile[] images,
                                         Principal principal) throws JsonProcessingException {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        ObjectMapper mapper = new ObjectMapper();
        EntryDto entryDto = mapper.readValue(entryJson, EntryDto.class);
        try{
            entriesService.createEntry(entryDto,images,user);
            return ResponseEntity.status(HttpStatus.CREATED).body("Successful Entry!!");
        }catch (IOException e) {
            return  ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Entry upload failed!!");
        }
    }

    @GetMapping("/getEntry/{entryId}")
    public ResponseEntity<?> getEntryById(@PathVariable Long entryId){
        try{
            Entries existingEntry=entriesService.getEntryById(entryId);
            return ResponseEntity.ok(existingEntry);
        } catch (UsernameNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Entry Not found with current ID");
        }
    }

    @GetMapping("/getAllEntries")
    public Page<EntryResponseDto> getAllEntries(@RequestParam(defaultValue = "0")int page,
                                                @RequestParam(defaultValue = "10")int size){

        PageRequest pageRequest= PageRequest.of(page,size, Sort.by(Sort.Direction.DESC, "entryDateTime"));

        return entriesService.getAllEntries(pageRequest);
    }
}
