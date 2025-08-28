import { Component } from '@angular/core';
import { MapComponent } from './components/map/map.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MapComponent], // ← Solo importa MapComponent
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>🌍 Explorador Mundial de Ciudades</h1>
      </header>
      <main>
        <app-map></app-map> <!-- Solo este componente -->
      </main>
    </div>
  `,
  styles: []
})
export class AppComponent {}
 