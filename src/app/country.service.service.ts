import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private apiUrl = 'https://restcountries.com/v3.1/name/';

  constructor(private http: HttpClient) {}

  getCountryInfo(country: string): Observable<any> {
    // https://restcountries.com/v3.1/name/{name}?fullText=true
    return this.http.get<any>(`${this.apiUrl}${encodeURIComponent(country)}?fullText=true`);
  }
}
