package com.notes.controller;

import com.notes.dto.NoteDto;
import com.notes.entity.Note;
import com.notes.entity.User;
import com.notes.repository.NoteRepository;
import com.notes.repository.UserRepository;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin
public class NoteController {
    private final NoteRepository notes;
    private final UserRepository users;

    public NoteController(NoteRepository notes, UserRepository users){ this.notes = notes; this.users = users; }

    @GetMapping
    public List<NoteDto> list(@AuthenticationPrincipal UserDetails principal){
        Long ownerId = users.findByEmail(principal.getUsername()).orElseThrow().getId();
        return notes.findByOwnerId(ownerId).stream().map(this::toDto).toList();
    }

    @PostMapping
    public NoteDto create(@AuthenticationPrincipal UserDetails principal,
                          @RequestBody NoteDto dto){
        User owner = users.findByEmail(principal.getUsername()).orElseThrow();
        Note n = new Note();
        n.setTitle(dto.title());
        n.setContent(dto.content());
        n.setOwner(owner);
        n = notes.save(n);
        return toDto(n);
    }

    @PutMapping("/{id}")
    public NoteDto update(@AuthenticationPrincipal UserDetails principal,
                          @PathVariable Long id,
                          @RequestBody NoteDto dto){
        Note n = notes.findById(id).orElseThrow();
        n.setTitle(dto.title());
        n.setContent(dto.content());
        n.setPinned(dto.pinned());
        n.setArchived(dto.archived());
        return toDto(notes.save(n));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){ notes.deleteById(id); }

    private NoteDto toDto(Note n){
        return new NoteDto(n.getId(), n.getTitle(), n.getContent(), n.isPinned(), n.isArchived());
    }
}
