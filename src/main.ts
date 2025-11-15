import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';
import 'zone.js';  // ✅ required for Angular change detection/bootstrapping

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
