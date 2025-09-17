import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminDashboardRoutingModule } from './admin-dashboard-routing.module';
import { CoursesComponent } from './courses/courses.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { SubscribersComponent } from './subscribers/subscribers.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    CoursesComponent,
             NotificationsComponent,
             SubscribersComponent
  ],
  imports: [
    CommonModule,
    AdminDashboardRoutingModule,
    RouterModule
  ]
})
export class AdminDashboardModule { }