import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { NgFor } from '@angular/common';
import { CATALAN_FAIRS } from '../../../model/fairs';

@Component({
  selector: 'app-regions-list',
  imports: [NgFor],
  templateUrl: './regions-list.html',
  styleUrl: './regions-list.css'
})
export class RegionsListComponent implements OnInit {
  @Output() comarcaSeleccionada = new EventEmitter<string>();

  regions: string[] = [];
  regionActiva: string = '';

  ngOnInit() {
    const totes = CATALAN_FAIRS.map(f => f.regionName);
    this.regions = [...new Set(totes)].sort();
  }

  seleccionar(region: string) {
    this.regionActiva = region;
    this.comarcaSeleccionada.emit(region);
  }
}
