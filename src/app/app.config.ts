import { ApplicationConfig } from '@angular/core';
import { provideClientHydration, withNoHttpTransferCache } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

// The landing page is the root component; links remain native fragment links.
// An empty router configuration lets Angular's SSG discover only the homepage.
export const appConfig: ApplicationConfig = {
  providers: [provideRouter([])],
};

export const hydrationConfig: ApplicationConfig = {
  providers: [provideClientHydration(withNoHttpTransferCache())],
};
