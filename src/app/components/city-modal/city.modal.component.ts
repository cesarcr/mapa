// src/app/components/city-modal/city.modal.component.ts
import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

import { City } from '../../models/city.model';
import { WeatherData } from '../../models/weather.model';
import { CountryInfo } from '../../models/country.model';
import { CountryService } from '../../services/country.service';
import { WeatherService } from '../../services/weather.service';

interface ModalData {
  city: City;
  weather?: WeatherData;
}

@Component({
  selector: 'app-city-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './city.modal.component.html',
  styleUrls: ['./city.modal.component.scss']
})
export class CityModalComponent implements OnInit {
  city: City;
  weather?: WeatherData;
  countryInfo?: CountryInfo;
  currentTime?: string;
  loadingCountry = true;
  loadingWeather = false;

  constructor(
    public dialogRef: MatDialogRef<CityModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData,
    private countryService: CountryService,
    private weatherService: WeatherService
  ) {
    this.city = data.city;
    this.weather = data.weather;
  }

  ngOnInit() {
    this.loadCountryInfo();
    this.loadCurrentTime();
    
    // Si no tenemos datos del clima, cargarlos
    if (!this.weather) {
      this.loadWeather();
    }
  }

  loadCountryInfo() {
    this.countryService.getCountryInfo(this.city.country).subscribe({
      next: (info) => {
        this.countryInfo = info;
        this.loadingCountry = false;
      },
      error: () => {
        this.loadingCountry = false;
      }
    });
  }

  loadCurrentTime() {
    this.countryService.getCurrentTime(this.city.timezone).subscribe({
      next: (time) => {
        this.currentTime = time;
      }
    });
  }

  loadWeather() {
    this.loadingWeather = true;
    this.weatherService.getWeather(
      this.city.coordinates.lat,
      this.city.coordinates.lng,
      this.city.name
    ).subscribe({
      next: (weather) => {
        this.weather = weather;
        this.loadingWeather = false;
      },
      error: () => {
        this.loadingWeather = false;
      }
    });
  }

  onClose() {
    this.dialogRef.close();
  }

  openInGoogleMaps() {
    const url = `https://www.google.com/maps/search/?api=1&query=${this.city.coordinates.lat},${this.city.coordinates.lng}`;
    window.open(url, '_blank');
  }

  formatPopulation(population: number): string {
    if (population >= 1000000) {
      return `${(population / 1000000).toFixed(1)}M`;
    } else if (population >= 1000) {
      return `${(population / 1000).toFixed(0)}K`;
    }
    return population.toString();
  }
}