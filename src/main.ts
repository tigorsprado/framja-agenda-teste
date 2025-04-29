import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideAnimations } from '@angular/platform-browser/animations';

bootstrapApplication(AppComponent, {
  providers: [...appConfig.providers] // 👈 aqui ele pega os providers (incluindo provideAnimations)
}).catch((err) => console.error(err));
  