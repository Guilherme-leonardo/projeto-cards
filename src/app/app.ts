import { Component } from '@angular/core';
import { CardsPageComponent } from "./modules/cards/pages/cards-page/cards-page.component/cards-page.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardsPageComponent],
  template: `
      <app-cards-page></app-cards-page>
      
    
  `,
  styles: [`
    .container {
      max-width: 1100px; margin: 24px auto; padding: 0 16px;
    }
    h1 { font-size: 1.5rem; margin-bottom: 16px; }
  `]
})
export class AppComponent {}
