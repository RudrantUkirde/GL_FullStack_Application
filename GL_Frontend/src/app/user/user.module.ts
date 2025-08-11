import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { SharedModule } from "../shared/shared.module";
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EntryDetailsComponent } from './entry-details/entry-details.component';
import { PostEntryComponent } from './post-entry/post-entry.component';




@NgModule({
  declarations: [
    UserDashboardComponent,
    EntryDetailsComponent,
    PostEntryComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    SharedModule,
    InfiniteScrollDirective,
    ReactiveFormsModule,
    FormsModule
]
})
export class UserModule { }
