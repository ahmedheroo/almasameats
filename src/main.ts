import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { setupBackButton } from './app/core/utils/native';

setupBackButton();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
