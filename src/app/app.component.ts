import { Component } from '@angular/core';

export interface MediaItem {
  id: number;
  name: string;
  medium: string;
  category: string;
  year: number | null;
  watchedOn: number | null;
  isFavorite: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  selectedMedium = 'All';
  newName = '';
  newMedium = 'Movies';
  newCategory = 'Science Fiction';
  newYear: number | null = 2024;

  mediaItems: MediaItem[] = [
    {
      id: 1,
      name: 'Firebug',
      medium: 'Series',
      category: 'Science Fiction',
      year: 2010,
      watchedOn: 1294166565384,
      isFavorite: false
    },
    {
      id: 2,
      name: 'The Small Tall',
      medium: 'Movies',
      category: 'Comedy',
      year: 2015,
      watchedOn: null,
      isFavorite: true
    },
    {
      id: 3,
      name: 'The Redemption',
      medium: 'Movies',
      category: 'Action',
      year: 2016,
      watchedOn: null,
      isFavorite: false
    },
    {
      id: 4,
      name: 'Hoopers',
      medium: 'Series',
      category: 'Drama',
      year: null,
      watchedOn: null,
      isFavorite: true
    },
    {
      id: 5,
      name: 'Happy Joe: Cheery Road',
      medium: 'Movies',
      category: 'Action',
      year: 2015,
      watchedOn: 1457166565384,
      isFavorite: false
    }
  ];

  get filteredItems(): MediaItem[] {
    if (this.selectedMedium === 'All') {
      return this.mediaItems;
    }
    return this.mediaItems.filter(item => item.medium === this.selectedMedium);
  }

  setFilter(medium: string): void {
    this.selectedMedium = medium;
  }

  toggleFavorite(item: MediaItem): void {
    item.isFavorite = !item.isFavorite;
  }

  deleteItem(id: number): void {
    this.mediaItems = this.mediaItems.filter(item => item.id !== id);
  }

  addItem(): void {
    const trimmed = this.newName.trim();
    if (!trimmed) {
      return;
    }
    const nextId = this.mediaItems.length > 0
      ? Math.max(...this.mediaItems.map(i => i.id)) + 1
      : 1;
    this.mediaItems.push({
      id: nextId,
      name: trimmed,
      medium: this.newMedium,
      category: this.newCategory,
      year: this.newYear,
      watchedOn: Date.now(),
      isFavorite: false
    });
    this.newName = '';
  }
}
