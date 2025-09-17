import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoursesComponent } from './courses/courses.component';
import { NotificationComponent } from './notifications/notifications.component';
import { SubscribersComponent } from './subscribers/subscribers.component';

const routes: Routes = [
  { path: 'courses', component: CoursesComponent },
  { path: 'notifications', component: NotificationComponent},
  { path: 'subscribers', component: SubscribersComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminDashboardRoutingModule { }