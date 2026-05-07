import { Component } from '@angular/core';
import { RegionsListComponent } from '../regions-list/regions-list';
import { RegionFairsListComponent } from '../region-fairs-list/region-fairs-list';

@Component({
    selector: 'app-home',
    imports: [RegionsListComponent, RegionFairsListComponent],
    templateUrl: './home.html',
    styleUrl: './home.css'
})
export class HomeComponent {
    regionSeleccionada: string = '';

    onComarcaSeleccionada(region: string) {
        this.regionSeleccionada = region;
    }
}
