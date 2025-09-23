import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminDashboardRoutingModule } from './admin-dashboard-routing.module';
import { CoursesComponent } from './courses/courses.component';
import { SubscribersComponent } from './subscribers/subscribers.component';
import { RouterModule } from '@angular/router';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';


@NgModule({
  declarations: [
    CoursesComponent,
    SubscribersComponent,
    AdminSidebarComponent,
    DashboardComponent,
    AdminNavbarComponent
  ],
  imports: [
    CommonModule,
    AdminDashboardRoutingModule,
    RouterModule
  ]
})
export class AdminDashboardModule { }