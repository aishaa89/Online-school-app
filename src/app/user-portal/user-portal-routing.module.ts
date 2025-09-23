import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserPortalComponent } from './user-portal/user-portal.component';
import { PackagesComponent } from './packages/packages.component';
import { HomeComponent } from './home/home.component';
import { authGuard } from '../Guards/auth.guard';
import { PricingComponent } from './pricing/pricing.component';
import { CoursesComponent } from './courses/courses.component';
import { CourseDetailsComponent } from './course-details/course-details.component';
import { PaymentComponent } from './payment/payment.component';
import { ReservedCoursesComponent } from './reserved-courses/reserved-courses.component';
import { EnrollmentCourseComponent } from './enrollment-course/enrollment-course.component';

const routes: Routes = [
  {  
    path: '', 
    component: UserPortalComponent, 
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'packages', component: PackagesComponent },
      { path: 'pricing', component: PricingComponent },
      { path: 'courses', component: CoursesComponent, canActivate: [authGuard] },
      { path: 'course-details/:id', component: CourseDetailsComponent },
      { path: 'payment', component: PaymentComponent },
      { path: 'reservedCourses', component: ReservedCoursesComponent, canActivate: [authGuard] },
      { path: 'enrollment/:id', component: EnrollmentCourseComponent, canActivate: [authGuard] }
    ]
  }
]; 

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserPortalRoutingModule { }