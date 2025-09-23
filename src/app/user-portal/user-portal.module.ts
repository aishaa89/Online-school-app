import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserPortalRoutingModule } from './user-portal-routing.module';
import { HomeComponent } from './home/home.component';
import { PackagesComponent } from './packages/packages.component';
import { UserPortalComponent } from './user-portal/user-portal.component';
import { HeaderComponent } from './header/header.component';
import { PaymentComponent } from './payment/payment.component';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { FooterComponent } from './footer/footer.component';
import { PricingComponent } from './pricing/pricing.component';
import { CoursesComponent } from './courses/courses.component';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { CourseDetailsComponent } from './course-details/course-details.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatSidenavModule } from '@angular/material/sidenav';
import { UserNotificationComponent } from './notification/notification.component';
import { ReservedCoursesComponent } from './reserved-courses/reserved-courses.component';
import { EnrollmentCourseComponent } from './enrollment-course/enrollment-course.component';
import { MatTabsModule } from '@angular/material/tabs';  

@NgModule({
  declarations: [
    HomeComponent,
    PackagesComponent,
    UserPortalComponent,
    HeaderComponent,
    FooterComponent,
    PricingComponent,
    CoursesComponent,
    TruncatePipe,
    CourseDetailsComponent,
    PaymentComponent,
    UserNotificationComponent,
    ReservedCoursesComponent,
    EnrollmentCourseComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    UserPortalRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatCardModule,
    MatListModule,
    MatDividerModule,
    FormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatSidenavModule,
    MatTabsModule,
  ]
})
export class UserPortalModule { }