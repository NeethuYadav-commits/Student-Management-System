import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@NgModule({
  declarations: [
    App,
    Dashboard,
    StudentForm,
    StudentList
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }