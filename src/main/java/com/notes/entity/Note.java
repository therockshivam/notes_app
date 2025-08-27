package com.notes.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.*;


@Getter
@Setter
@RequiredArgsConstructor
@Entity
public class Note {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(nullable = false)
    private String title;


    @Lob
    @Column(nullable = false)
    private String content; // store ciphertext when E2EE is added


    private boolean pinned;
    private boolean archived;


    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();


    @ManyToOne(fetch = FetchType.LAZY)
    private User owner;


    @ManyToMany
    @JoinTable(
            name = "note_tags",
            joinColumns = @JoinColumn(name = "note_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();


    @PreUpdate
    public void onUpdate(){ this.updatedAt = Instant.now(); }

}