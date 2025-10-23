import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {LayoutComponent} from './layout/layout.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'feedbacks',
        loadChildren: () => import('../feedbacks/feedbacks.module').then((m) => m.FeedbacksModule),
        data: { title: 'Feedbacks' , header: 'Feedbacks' },
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemplateRoutingModule { }
