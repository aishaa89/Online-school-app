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
 filteredCourses: any[] = [];
  selectedMode: string = 'all';
 user = this._AuthServiceService.getDecodedToken();
   isreserve:boolean=false;
  reservations: any[] = [];
  constructor(
    private coursesService: CoursesService,
    private router: Router,
    private _AuthServiceService:AuthServiceService
  ) { }

  ngOnInit(): void {
    this.loadCourses();
    this.coursesService.reservations$.subscribe(res => {
    this.reservations = res; 
  });
    console.log( this.reservations  );
    
  
  }

loadCourses(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.coursesService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.isLoading = false;
       this.filteredCourses = courses;
         if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify(courses));
          }

        this.courses=JSON.parse(localStorage.getItem('courses') || '[]');
        this.filterCourses();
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


 
filterCourses() {
 if (this.selectedMode === 'online') {
      this.filteredCourses = this.courses.filter(c => c.isOnline === true);
      

    } else if (this.selectedMode === 'offline') {
      this.filteredCourses = this.courses.filter(c => c.isOnline === false);
    }else {
    this.filteredCourses = [...this.courses];
  }
  }


 reserve(course: Course): void {
   if (!this.user) return;
   this.isreserve=true;
  const success = this.coursesService.reserveSeat(course.id, this.user.email);

  if (success) {
    alert(`Seat reserved for ${course.name}`);
    this.loadCourses(); 
  } else {
    alert('Course is full. You have been added to the waiting list.');
  }
}




cancelSeat(courseId: number) {
  // const user = this._AuthServiceService.getDecodedToken();

  if (this.coursesService.cancelSeat(courseId, this.user.email)) {
    this.loadCourses(); 
  }
}


isReserved(courseId: number): boolean {

  return this.coursesService.isReserved(courseId, this.user.email);
}


isInWaitingList(course: any): boolean {
  
return course.waitingList?.includes(this.user.email) || false;}




getReservationStatus(courseId: number): string | null {
  let res = this.reservations.find(
    (r: any) => r.courseId == courseId && r.userEmail === this.user.email );
  return res ? res.status : null; 
}


}


