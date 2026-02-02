
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule
  ],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {

  // ⬅️ INPUT
  // País o ciudad inicial que llega desde el componente padre
  @Input() initialCountry: string = '';

  // ⬆️ OUTPUT
  // Emite el país seleccionado al componente padre
  @Output() countrySelected: EventEmitter<string> = new EventEmitter();

  // ⬆️ OUTPUT
  // Emite los datos del clima obtenidos
  @Output() weatherData: EventEmitter<any> = new EventEmitter();

  // ⬆️ OUTPUT
  // Emite un evento para volver atrás (opcional)
  @Output() goBack: EventEmitter<void> = new EventEmitter();

  // Ubicación ingresada por el usuario
  location: string = '';

  // Controla el estado de carga (spinner)
  loading: boolean = false;
  error: string = '';

  // Almacena los datos del clima
  weather: any;

  constructor(
    private http: HttpClient,              
    private weatherService: WeatherService,// Servicio del clima
    private router: Router                 
  ) {}

  // Se ejecuta al inicializar el componente
  ngOnInit() {
    // Si viene un país/ciudad inicial, se busca automáticamente
    if (this.initialCountry) {
      this.location = this.initialCountry;
      this.obtenerClima();
    }
  }

  // 🔹 Navega de regreso al Home
  irHome() {
    this.router.navigate(['/home']); 
  }

  // 🔍 Función principal para obtener el clima
  obtenerClima() {

    // Si el input está vacío, no hace nada
    if (!this.location.trim()) return;

    // Activa el estado de carga y limpia errores previos
    this.loading = true;
    this.error = '';
    this.weather = null;

    // URL para obtener coordenadas usando Open-Meteo Geocoding
    const geoUrl =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(this.location)}`;

    // 1️⃣ Obtener coordenadas de la ubicación
    this.http.get<any>(geoUrl).subscribe({
      next: geoData => {

        // Si no hay resultados, muestra error
        if (!geoData.results || geoData.results.length === 0) {
          this.error = 'No se encontró la ubicación';
          this.loading = false;
          return;
        }

        // Extrae latitud y longitud
        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        // 2️⃣ Obtener clima usando las coordenadas
        this.weatherService.getCurrentWeather(lat, lon).subscribe({
          next: data => {

            // Arma el objeto del clima con los datos necesarios
            this.weather = {
              temperature: data.current_weather.temperature,
              windspeed: data.current_weather.windspeed,
              winddirection: data.current_weather.winddirection,
              city: geoData.results[0].name,
              country: geoData.results[0].country
            };

            // Emite el país seleccionado
            this.countrySelected.emit(this.weather.country);

            // Emite los datos del clima al padre
            this.weatherData.emit(this.weather);

            // Desactiva el loading
            this.loading = false;
          },
          error: err => {
            console.error(err);
            this.error = 'Error obteniendo el clima';
            this.loading = false;
          }
        });
      },
      error: err => {
        console.error(err);
        this.error = 'Error obteniendo las coordenadas';
        this.loading = false;
      }
    });
  }
}
