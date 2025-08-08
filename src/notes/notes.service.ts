import { Injectable } from '@nestjs/common';

interface Note {
  id: number;
  title: string;
  content: string;
}

@Injectable()
export class NotesService {
  private notes: Note[] = [];
  private idCounter = 1;

  findAll(): Note[] {
    return this.notes;
  }

  findOne(id: number): Note | undefined {
    const note = this.notes.find(n => n.id === id);
    return this.notes.find(note => note.id === id);
  }

  create(title: string, content: string): Note {
    const newNote = { id: this.idCounter++, title, content };
    this.notes.push(newNote);
    return newNote;
  }

  update(id: number, title: string, content: string): Note {
    const note = this.findOne(id);
    if (note) {
      note.title = title;
      note.content = content;
    }
    return note!;
  }

  remove(id: number): void {
    this.notes = this.notes.filter(note => note.id !== id);
  }
}
