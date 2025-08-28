// src/app/services/country.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { CountryInfo } from '../models/country.model';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private baseUrl = 'https://restcountries.com/v3.1/name';

  // Datos mock como fallback
  private mockCountryData: { [key: string]: CountryInfo } = {
    'México': {
      population: 126000000,
      currency: 'Peso mexicano (MXN)',
      languages: ['Español'],
      capital: 'Ciudad de México',
      region: 'América',
      subregion: 'América del Norte',
      flag: 'https://flagcdn.com/mx.svg'
    },
    'Francia': {
      population: 67000000,
      currency: 'Euro (EUR)',
      languages: ['Francés'],
      capital: 'París',
      region: 'Europa',
      subregion: 'Europa Occidental',
      flag: 'https://flagcdn.com/fr.svg'
    },
    'Estados Unidos': {
      population: 331000000,
      currency: 'Dólar estadounidense (USD)',
      languages: ['Inglés'],
      capital: 'Washington DC',
      region: 'América',
      subregion: 'América del Norte',
      flag: 'https://flagcdn.com/us.svg'
    },
    'Irán': {
      population: 84000000,
      currency: 'Rial iraní (IRR)',
      languages: ['Persa'],
      capital: 'Teherán',
      region: 'Asia',
      subregion: 'Asia Occidental',
      flag: 'https://flagcdn.com/ir.svg'
    },
    'Rusia': {
      population: 146000000,
      currency: 'Rublo ruso (RUB)',
      languages: ['Ruso'],
      capital: 'Moscú',
      region: 'Europa',
      subregion: 'Europa Oriental',
      flag: 'https://flagcdn.com/ru.svg'
    },
    'Reino Unido': {
      population: 67000000,
      currency: 'Libra esterlina (GBP)',
      languages: ['Inglés'],
      capital: 'Londres',
      region: 'Europa',
      subregion: 'Europa del Norte',
      flag: 'https://flagcdn.com/gb.svg'
    },
    'China': {
      population: 1400000000,
      currency: 'Yuan chino (CNY)',
      languages: ['Chino mandarín'],
      capital: 'Pekín',
      region: 'Asia',
      subregion: 'Asia Oriental',
      flag: 'https://flagcdn.com/cn.svg'
    },
    'Ghana': {
      population: 32000000,
      currency: 'Cedi ghanés (GHS)',
      languages: ['Inglés'],
      capital: 'Accra',
      region: 'África',
      subregion: 'África Occidental',
      flag: 'https://flagcdn.com/gh.svg'
    },
    'Etiopía': {
      population: 117000000,
      currency: 'Birr etíope (ETB)',
      languages: ['Amhárico'],
      capital: 'Addis Abeba',
      region: 'África',
      subregion: 'África Oriental',
      flag: 'https://flagcdn.com/et.svg'
    }
  };

  constructor(private http: HttpClient) { }

  getCountryInfo(countryName: string): Observable<CountryInfo> {
    const url = `${this.baseUrl}/${countryName}`;
    
    return this.http.get<any[]>(url).pipe(
      map(data => this.transformApiData(data[0])),
      catchError(() => {
        // Si falla la API, usar datos mock
        return of(this.getMockData(countryName));
      })
    );
  }

  private transformApiData(data: any): CountryInfo {
    const currencies = Object.values(data.currencies || {});
    const languages = Object.values(data.languages || {});
    
    return {
      population: data.population || 0,
      currency: currencies.length > 0 ? `${(currencies[0] as any).name} (${(currencies[0] as any).symbol})` : 'No disponible',
      languages: languages as string[],
      capital: Array.isArray(data.capital) ? data.capital[0] : data.capital || 'No disponible',
      region: data.region || 'No disponible',
      subregion: data.subregion || 'No disponible',
      flag: data.flags?.svg || data.flags?.png || ''
    };
  }

  private getMockData(countryName: string): CountryInfo {
    return this.mockCountryData[countryName] || this.mockCountryData['México'];
  }

  getCurrentTime(timezone: string): Observable<string> {
    // Para simplicidad, usaremos datos mock de tiempo
    const mockTimes: { [key: string]: string } = {
      'America/Mexico_City': '12:27 PM',
      'Europe/Paris': '8:27 PM',
      'America/New_York': '2:27 PM',
      'Asia/Tehran': '10:57 PM',
      'Europe/Moscow': '9:27 PM',
      'Europe/London': '7:27 PM',
      'Asia/Shanghai': '2:27 AM (+1)',
      'Africa/Accra': '7:27 PM',
      'Africa/Addis_Ababa': '10:27 PM'
    };

    return of(mockTimes[timezone] || '12:00 PM');
  }
}