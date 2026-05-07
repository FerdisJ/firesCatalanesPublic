import { Component, Input, OnChanges, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CATALAN_FAIRS } from '../../../model/fairs';

@Component({
  selector: 'app-region-fairs-list',
  imports: [NgFor, NgIf],
  templateUrl: './region-fairs-list.html',
  styleUrl: './region-fairs-list.css'
})
export class RegionFairsListComponent implements OnChanges {
  @Input() region: string = '';
  @Output() preferidaCanviada = new EventEmitter<any>();

  fires: any[] = [];
  preferides: string[] = [];

  ngOnChanges() {
    this.fires = CATALAN_FAIRS.filter(f => f.regionName === this.region);
    const saved = localStorage.getItem('preferides');
    this.preferides = saved ? JSON.parse(saved) : [];
  }

  esPreferida(activityId: string): boolean {
    return this.preferides.includes(activityId);
  }

  togglePreferida(fira: any) {
    if (this.esPreferida(fira.activityId)) {
      this.preferides = this.preferides.filter(id => id !== fira.activityId);
    } else {
      this.preferides.push(fira.activityId);
    }
    localStorage.setItem('preferides', JSON.stringify(this.preferides));
    this.preferidaCanviada.emit(fira);
  }

  formatarData(data: string): string {
    const d = new Date(data);
    return d.toLocaleDateString('ca-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
