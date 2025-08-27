import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';

@Component({
selector: 'app-note-editor',
standalone: true,
imports: [CommonModule, FormsModule],
template: `
<form (ngSubmit)="save()" style="display:flex; gap:8px; flex-direction:column; max-width:600px;">
<input [(ngModel)]="title" name="title" placeholder="Title" required>
<textarea [(ngModel)]="content" name="content" placeholder="Write..." rows="6" required></textarea>
<button type="submit">Add Note</button>
</form>
`
})
export class NoteEditorComponent {
@Output() saved = new EventEmitter<void>();
title = ''; content = '';
constructor(private api: ApiService) {}
  save(){ this.api.createNote({ title: this.title, content: this.content }).subscribe(() => { this.title=''; this.content=''; this.saved.emit(); }); }
}
