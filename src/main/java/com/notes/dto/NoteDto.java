package com.notes.dto;

public record NoteDto(Long id, String title, String content, boolean pinned, boolean archived) {}
