// src/app/components/map/map.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoogleMapsModule } from '@angular/google-maps';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

import { CityModalComponent } from '../city-modal/city.modal.component';
import { City, CITIES } from '../../models/city.model';
import { WeatherService } from '../../services/weather.service';
import { WeatherData } from '../../models/weather.model';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [
    CommonModule,
    GoogleMapsModule,
    MatButtonModule,
    MatCardModule,
    MatGridListModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements OnInit {
  cities = CITIES;
  center = { lat: 20, lng: 0 }; // Centro mundial
  zoom = 2;
  
  mapOptions: google.maps.MapOptions = {
    mapTypeId: 'roadmap',
    zoomControl: true,
    scrollwheel: true,
    disableDoubleClickZoom: false,
    maxZoom: 15,
    minZoom: 1,
    styles: [
      {
        featureType: 'water',
        elementType: 'geometry',
        stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
      },
      {
        featureType: 'landscape',
        elementType: 'geometry',
        stylers: [{ color: '#f5f5f5' }, { lightness: 20 }]
      }
    ]
  };

  markers: any[] = [];
  cityWeatherData: { [key: string]: WeatherData } = {};
  loadingWeather: { [key: string]: boolean } = {};

  constructor(
    private dialog: MatDialog,
    private weatherService: WeatherService
  ) {}

  ngOnInit() {
    this.setupMarkers();
    this.loadWeatherForAllCities();
  }

  setupMarkers() {
    this.markers = this.cities.map(city => ({
      position: city.coordinates,
      title: `${city.name}, ${city.country}`,
      city: city,
      options: {
        icon: {
          url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
          scaledSize: new google.maps.Size(32, 32)
        }
      }
    }));
  }

  loadWeatherForAllCities() {
    this.cities.forEach(city => {
      this.loadingWeather[city.name] = true;
      this.weatherService.getWeather(city.coordinates.lat, city.coordinates.lng, city.name)
        .subscribe({
          next: (weather) => {
            this.cityWeatherData[city.name] = weather;
            this.loadingWeather[city.name] = false;
          },
          error: () => {
            this.loadingWeather[city.name] = false;
          }
        });
    });
  }

  openCityModal(city: City) {
    this.dialog.open(CityModalComponent, {
      width: '800px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      data: {
        city: city,
        weather: this.cityWeatherData[city.name]
      },
      panelClass: 'city-modal-panel'
    });
  }

  onMarkerClick(marker: any) {
    this.openCityModal(marker.city);
  }

  getCityWeather(cityName: string): WeatherData | null {
    return this.cityWeatherData[cityName] || null;
  }

  isLoadingWeather(cityName: string): boolean {
    return this.loadingWeather[cityName] || false;
  }
}