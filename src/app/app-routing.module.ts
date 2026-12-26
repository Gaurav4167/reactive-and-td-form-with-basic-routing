import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TemlateDrivenComponent } from './feautures/temlate-driven/temlate-driven.component';
import { ReactiveFormComponent } from './feautures/reactive-form/reactive-form.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'TDForm',
    pathMatch: 'full'
  },
  {
    path: 'TDForm',
    component: TemlateDrivenComponent,
  },
  {
    path: 'ReactiveForm',
    component: ReactiveFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
