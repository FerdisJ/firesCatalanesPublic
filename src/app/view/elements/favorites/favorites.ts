import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CATALAN_FAIRS } from '../../../model/fairs';

@Component({
  selector: 'app-favorites',
  imports: [NgFor, NgIf],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesComponent implements OnInit {
  preferides: any[] = [];

  ngOnInit() {
    this.carregarPreferides();
  }

  carregarPreferides() {
    const saved = localStorage.getItem('preferides');
    const ids: string[] = saved ? JSON.parse(saved) : [];
    this.preferides = CATALAN_FAIRS.filter(f => ids.includes(f.activityId));
  }

  eliminar(fira: any) {
    const saved = localStorage.getItem('preferides');
    let ids: string[] = saved ? JSON.parse(saved) : [];
    ids = ids.filter(id => id !== fira.activityId);
    localStorage.setItem('preferides', JSON.stringify(ids));
    this.carregarPreferides();
  }

  formatarData(data: string): string {
    const d = new Date(data);
    return d.toLocaleDateString('ca-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
