import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FeedbackComponent} from './feedback/feedback.component';
import {CreateComponent} from './create/create.component';
import {ShowComponent} from './show/show.component';

const routes: Routes = [
  {
    path: '',
    component: FeedbackComponent,
  },
  {
    path: 'create',
    component: CreateComponent,
  },
  {
    path: 'show/:id',
    component: ShowComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeedbacksRoutingModule { }
