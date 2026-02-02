import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GeoService {

  constructor(private http: HttpClient) {}

  getCountryInfo(country: string) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(country)}&count=1&language=es`;
    return this.http.get<any>(url);
  }
}
