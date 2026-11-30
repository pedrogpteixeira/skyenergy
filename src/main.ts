import { mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig, hydrationConfig } from './app/app.config';

// The development server still serves CSR. Only hydrate when Angular's SSG
// supplied a hydration marker; otherwise bootstrap normally.
const config = document.querySelector('se-root[ngh]')
  ? mergeApplicationConfig(appConfig, hydrationConfig)
  : appConfig;

bootstrapApplication(AppComponent, config)
  .then(() => {
    // Legacy URLs redirect to homepage fragments. Ensure the target is scrolled into view after bootstrap (also for CSR development).
    const anchor = window.location.hash.slice(1);
    if (anchor === 'para-quem' || anchor === 'pedir-analise') {
      requestAnimationFrame(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' });
      });
    }
  })
  .catch(error => console.error('Falha ao iniciar Sky Energy:', error));
