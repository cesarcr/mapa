// src/app/models/city.model.ts

export interface City {

  id: number;

  name: string;

  country: string;

  coordinates: {

    lat: number;

    lng: number;

  };

  timezone: string;

  funFacts: string[];

}

export const CITIES: City[] = [

  {

    id: 1,

    name: 'Ciudad de México',

    country: 'México',

    coordinates: { lat: 19.4326, lng: -99.1332 },

    timezone: 'America/Mexico_City',

    funFacts: [

      'Es una de las ciudades más grandes del mundo con más de 21 millones de habitantes',

      'Se encuentra a 2,240 metros sobre el nivel del mar',

      'Fue construida sobre el antiguo lago de Texcoco'

    ]

  },

  {

    id: 2,

    name: 'París',

    country: 'Francia', 

    coordinates: { lat: 48.8566, lng: 2.3522 },

    timezone: 'Europe/Paris',

    funFacts: [

      'La Torre Eiffel fue construida en 1889',

      'Tiene más de 400 parques y jardines',

      'Es conocida como la "Ciudad de la Luz"'

    ]

  },

  // ... Agrega las otras 7 ciudades aquí

  {

    id: 3,

    name: 'Washington DC',

    country: 'Estados Unidos',

    coordinates: { lat: 38.9072, lng: -77.0369 },

    timezone: 'America/New_York',

    funFacts: [

      'No pertenece a ningún estado',

      'Alberga la Biblioteca del Congreso',

      'Tiene más de 70 museos'

    ]

  }

];
 