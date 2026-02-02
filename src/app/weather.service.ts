import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  constructor(private http: HttpClient) {}

  // 🌍 Geocoding API
  getCoordinates(location: string) {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}`;
    return this.http.get<any>(geoUrl);
  }

  // 🌤️ Weather API
  getCurrentWeather(latitude: number, longitude: number){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    return this.http.get<any>(url);
  }
}
