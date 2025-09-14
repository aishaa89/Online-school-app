import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from '../../models/data-model';
import { CoursesService } from '../../Services/courses.service';
import { AuthServiceService } from '../../Services/auth-service.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.scss']
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  isLoading = true;
  errorMessage: string = '';

  constructor(
    private coursesService: CoursesService,
    private router: Router,
    private _AuthServiceService:AuthServiceService
  ) { }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.coursesService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.isLoading = false;

         if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify(courses));
          }

        this.courses=JSON.parse(localStorage.getItem('courses') || '[]');

      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.errorMessage = 'Failed to load courses. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  viewCourseDetails(course: Course): void {
  this.router.navigate(['/user/course-details', course.id]);
}


buyCourse(course:Course): void {
  const user = this._AuthServiceService.getDecodedToken();
  if (!user) {
    return;
   }
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push({
    ...course,
    userEmail: user.email,
    baseCurrency:"USD"  
  });
  localStorage.setItem('cart', JSON.stringify(cart));
 
  
  this.router.navigate(['/user/pricing']);
 }


 reserve(course: Course): void {
  const user = this._AuthServiceService.getDecodedToken();
  if (!user) return;

  const success = this.coursesService.reserveSeat(course.id, user.email);

  if (success) {
    alert(`Seat reserved for ${course.name}`);
    this.loadCourses(); 
  } else {
    alert('No seats available');
  }
}




}
