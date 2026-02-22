import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import 'C:/dev/src/public/bundle-ts/dist/bundle.js';

console.log('Main.ts: Starting Angular application...');

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations()
  ]
})
  .then(() => {
    console.log('Main.ts: Angular application started successfully!');
  })
  .catch((err: any) => {
    console.error('Main.ts: Error starting Angular application:', err);
  });