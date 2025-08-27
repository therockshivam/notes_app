import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Note { id?: number; title: string; content: string; pinned?: boolean; archived?: boolean; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) { }
  listNotes() { return this.http.get<Note[]>(`${environment.apiUrl}/notes`); }
  createNote(note: Note) { return this.http.post<Note>(`${environment.apiUrl}/notes`, note); }
  updateNote(id: number, note: Note) { return this.http.put<Note>(`${environment.apiUrl}/notes/${id}`, note); }
  deleteNote(id: number) { return this.http.delete(`${environment.apiUrl}/notes/${id}`); }
}
