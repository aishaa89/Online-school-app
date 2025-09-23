import { Component } from '@angular/core';
import { AuthServiceService } from '../../Services/auth-service.service';
import { CoursesService } from '../../Services/courses.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-reserved-courses',
  templateUrl: './reserved-courses.component.html',
  styleUrl: './reserved-courses.component.scss'
})
export class ReservedCoursesComponent {
  reservations: any[] = [];
  constructor(private _AuthServiceService:AuthServiceService,
    private _CoursesService:CoursesService,
  private _router:Router){};


  userEmail=this._AuthServiceService.getDecodedToken().email;

    ngOnInit(): void {
    this.loadReservations();
      setInterval(() => {
    this.loadReservations();
  }, 2000);
  }


  loadReservations() {
    let courses = JSON.parse(localStorage.getItem('courses') || '[]');
    let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');

    this.reservations = reservations
      .filter((r: any) => r.userEmail === this.userEmail)
      .map((r: any) => {
        let course = courses.find((c: any) => c.id === r.courseId);
        return {
          ...r,
          courseName: course?.name || 'Unknown Course',
          courseImg: course?.imageUrl || 'assets/default-course.jpg',
          mentor: course?.mentor?.name || 'Unknown Mentor',
          level: course?.level || 'N/A'
        };
      });
  }


cancelReservation(courseId: number) {

  if (this._CoursesService.cancelSeat(courseId, this.userEmail)) {
    this.loadReservations(); 
  }
}


  
  startCourse(courseId: number) {
    this._router.navigate(['user/enrollment', courseId]);
  }



}
