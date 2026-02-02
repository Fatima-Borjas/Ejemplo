import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FeatureCardComponent } from '../feature-cards/feature-cards.component';
import { WeatherService } from '../weather.service';

// Interfaz Feature
interface Feature {
  icon: string;
  title: string;
  code: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FeatureCardComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  features: Feature[] = [];              // Lista de tarjetas
  selectedFeature: Feature | null = null; // Tarjeta seleccionada
  weatherData: any = null;               // Datos del clima
  loading = false;                       

  constructor(
    private router: Router,
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    fetch('/data/features.json')
      .then(res => res.json())
      .then(data => this.features = data);
  }

  // Se ejecuta al recibir la tarjeta seleccionada del hijo
  onFeatureSelected(feature: Feature) {
    this.selectedFeature = feature;
    this.loading = true;

    this.weatherService.getCoordinates(feature.title).subscribe({
      next: geo => {
        if (!geo.results || geo.results.length === 0) {
          this.loading = false;
          return;
        }

        const { latitude, longitude, name, country } = geo.results[0];

        this.weatherService.getCurrentWeather(latitude, longitude).subscribe({
          next: weather => {
            this.weatherData = {
              city: name,
              country,
              temperature: weather.current_weather.temperature,
              wind: weather.current_weather.windspeed,
              code: weather.current_weather.weathercode
            };
            this.loading = false;
          },
          error: () => this.loading = false
        });
      },
      error: () => this.loading = false
    });
  }

  cerrarModal() {
    this.selectedFeature = null;
    this.weatherData = null;
    this.loading = false;
  }

  irInicio() {
    this.router.navigate(['/inicio']);
  }

  irClima() {
    this.router.navigate(['/weather']);
  }
}
