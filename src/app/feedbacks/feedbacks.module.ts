import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {FeedbacksRoutingModule} from './feedbacks-routing.module';
import {FeedbackComponent} from './feedback/feedback.component';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable
} from "@angular/material/table";
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatError, MatFormField, MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatIcon} from '@angular/material/icon';
import {MatButton, MatMiniFabButton} from '@angular/material/button';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {MatInput} from '@angular/material/input';
import {MatTooltip} from '@angular/material/tooltip';
import {MatCard, MatCardContent, MatCardHeader} from '@angular/material/card';
import {MatPaginator} from '@angular/material/paginator';
import { CreateComponent } from './create/create.component';
import {MatSidenavContent} from '@angular/material/sidenav';
import { ShowComponent } from './show/show.component';


@NgModule({
  declarations: [
    FeedbackComponent,
    CreateComponent,
    ShowComponent
  ],
  imports: [
    CommonModule,
    FeedbacksRoutingModule,
    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef,
    ReactiveFormsModule,
    MatFormField,
    MatSelect,
    MatOption,
    MatIcon,
    FormsModule,
    MatButton,
    MatLabel,
    MatGridList,
    MatGridTile,
    MatInput,
    MatTooltip,
    MatMiniFabButton,
    MatCard,
    MatCardHeader,
    MatPaginator,
    MatCardContent,
    MatSidenavContent,
    MatError
  ]
})
export class FeedbacksModule { }
