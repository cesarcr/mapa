// src/app/services/weather.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { WeatherData } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = '02e6132a1cfadb46f0fb213df70e5d01';
  private baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  // Datos mock como fallback
  private mockWeatherData: { [key: string]: WeatherData } = {
    'Ciudad de México': {
      temperature: 18,
      description: 'Parcialmente nublado',
      icon: '02d',
      humidity: 65,
      windSpeed: 3,
      feelsLike: 17
    },
    'París': {
      temperature: 15,
      description: 'Lluvia ligera',
      icon: '10d',
      humidity: 80,
      windSpeed: 4,
      feelsLike: 14
    },
    'Washington DC': {
      temperature: 22,
      description: 'Soleado',
      icon: '01d',
      humidity: 55,
      windSpeed: 2,
      feelsLike: 24
    },
    'Teherán': {
      temperature: 28,
      description: 'Despejado',
      icon: '01d',
      humidity: 35,
      windSpeed: 1,
      feelsLike: 30
    },
    'Moscú': {
      temperature: 8,
      description: 'Nublado',
      icon: '04d',
      humidity: 75,
      windSpeed: 5,
      feelsLike: 6
    },
    'Londres': {
      temperature: 12,
      description: 'Lluvia moderada',
      icon: '10d',
      humidity: 85,
      windSpeed: 6,
      feelsLike: 10
    },
    'Pekín': {
      temperature: 20,
      description: 'Bruma',
      icon: '50d',
      humidity: 60,
      windSpeed: 2,
      feelsLike: 21
    },
    'Accra': {
      temperature: 30,
      description: 'Parcialmente nublado',
      icon: '02d',
      humidity: 80,
      windSpeed: 3,
      feelsLike: 35
    },
    'Addis Abeba': {
      temperature: 16,
      description: 'Soleado',
      icon: '01d',
      humidity: 45,
      windSpeed: 2,
      feelsLike: 18
    }
  };

  constructor(private http: HttpClient) { }


  getWeather(lat: number, lon: number, cityName: string): Observable<WeatherData> {

  const url = `${this.baseUrl}?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=es`;

  return this.http.get<any>(url).pipe(

    map(data => this.transformApiData(data)),

    catchError(() => {

      // Si falla la API, usar datos mock

      return of(this.getMockData(cityName));

    })

  );

}
 
private transformApiData(data: any): WeatherData {

  return {

    temperature: Math.round(data.main.temp),

    description: data.weather[0].description,

    icon: data.weather[0].icon,

    humidity: data.main.humidity,

    windSpeed: Math.round(data.wind?.speed || 0),

    feelsLike: Math.round(data.main.feels_like)

  };

}
 
private getMockData(cityName: string): WeatherData {

  return this.mockWeatherData[cityName] || this.mockWeatherData['Ciudad de México'];

}
 

  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }
  
}
