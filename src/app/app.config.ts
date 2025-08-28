import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
 
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAnimations(),
    {
      provide: 'GOOGLE_MAPS_API_KEY',
      useValue: 'AlzaSyQqcgLkxHNsTedu60VsII2RKi7mIrh5UnuJ'
    }
  ]
};