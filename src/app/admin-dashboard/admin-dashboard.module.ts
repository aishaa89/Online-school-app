import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminDashboardRoutingModule } from './admin-dashboard-routing.module';
import { CoursesComponent } from './courses/courses.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { SubscribersComponent } from './subscribers/subscribers.component';
import { RouterModule } from '@angular/router';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { DashboardComponent } from './dashboard/dashboard.component';


@NgModule({
  declarations: [
    CoursesComponent,
    NotificationsComponent,
    SubscribersComponent,
    AdminSidebarComponent,
    DashboardComponent
  ],
  imports: [
    CommonModule,
    AdminDashboardRoutingModule,
    RouterModule
  ]
})
export class AdminDashboardModule { }