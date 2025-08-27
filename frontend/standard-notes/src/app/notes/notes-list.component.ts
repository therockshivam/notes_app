import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Note } from '../core/api.service';
import { NoteEditorComponent } from './note-editor.component';

@Component({
selector: 'app-notes-list',
standalone: true,
imports: [CommonModule, NoteEditorComponent],
template: `
<h2>Your Notes</h2>
<app-note-editor (saved)="reload()"></app-note-editor>
<div *ngFor="let n of notes" style="border:1px solid #ccc; padding:8px; margin:8px 0;">
<b>{{n.title}}</b>
<pre>{{n.content}}</pre>
<button (click)="edit(n)">Edit</button>
<button (click)="remove(n)">Delete</button>
</div>
`
})
export class NotesListComponent {
notes: Note[] = [];
constructor(private api: ApiService){ this.reload(); }
  reload(){ this.api.listNotes().subscribe(res => this.notes = res); }
  edit(n: Note){ /* left for you: open modal/editor with note prefilled */ }
  remove(n: Note){ if(n.id) this.api.deleteNote(n.id).subscribe(() => this.reload()); }
}
