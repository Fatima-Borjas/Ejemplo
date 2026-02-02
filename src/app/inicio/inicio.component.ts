import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FeatureCardComponent } from "../feature-cards/feature-cards.component";
import { Feature } from '../models/feature.model';
import { GeoService } from '../geo.service.service';
import { CountryService } from '../country.service.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FeatureCardComponent
  ],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  features: Feature[] = [];        // 👈 para las tarjetas (sin descripción)
  allFeatures: Feature[] = [];     // 👈 datos completos
  selectedFeature: Feature | null = null;
  loading: any;

  constructor(private router: Router, private geoService: GeoService, private countryService: CountryService) { }

  ngOnInit(): void {
    fetch('/data/features-geo.json')
      .then(res => res.json())
      .then((data: Feature[]) => {
        // tarjetas SIN descripción
        this.features = data.map(f => ({
          icon: f.icon,
          title: f.title,
          code: f.code,
          description: ''
        }));
      });
  }

  onFeatureSelected(feature: Feature) {
    this.loading = true;

    this.countryService.getCountryInfo(feature.title).subscribe({
      next: res => {
        const country = res[0]; // REST Countries devuelve un array

        this.selectedFeature = {
          ...feature,
          description: `
            Capital: ${country.capital?.[0] || 'Desconocida'}
            Población: ${country.population?.toLocaleString() || 'Desconocida'}
            Región: ${country.region || 'Desconocida'}
            Mapa: ${country.maps?.googleMaps || 'No disponible'}
`
        };

        this.loading = false;
      },
      error: () => {
        this.selectedFeature = {
          ...feature,
          description: 'Error cargando información del país.'
        };
        this.loading = false;
      }
    });
  }
  cerrarModal() {
    this.selectedFeature = null;
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
