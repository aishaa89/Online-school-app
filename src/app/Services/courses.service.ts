import { Injectable } from '@angular/core';
import { catchError, Observable, throwError, map, forkJoin, BehaviorSubject } from 'rxjs';
import { Course, CourseDetail, CourseMaterial } from '../models/data-model';
import { BaseService } from './base.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CoursesService extends BaseService {
  protected override apiUrl = `${environment.apiBaseUrl}`;
  notificationService: any;
  private reservationsSubject = new BehaviorSubject<any[]>(this.loadReservations());
  reservations$ = this.reservationsSubject.asObservable();

  getCourses(): Observable<Course[]> {
    return this.get<Course[]>(`/courses`).pipe(
      catchError(error => {
        console.error('Error fetching courses:', error);
        return throwError(() => new Error('Failed to fetch courses'));
      })
    );
  }

  getCourseById(id: number): Observable<CourseDetail> {
    return forkJoin({
      courses: this.get<Course[]>(`/courses`),
      courseDetails: this.get<any[]>(`/courseDetails`)
    }).pipe(
      map(({ courses, courseDetails }) => {
        const course = courses.find(c =>Number(c.id) === id);
        if (!course) {
          throw new Error(`Course with id ${id} not found`);
        }

        const courseDetail = courseDetails.find(cd => cd.courseId === id);
        const materials = courseDetail?.materials || [];

        return {
          ...course,
          materials: materials.sort((a: CourseMaterial, b: CourseMaterial) => a.id - b.id)
        } as CourseDetail;
      }),
      catchError(error => {
        console.error('Error fetching course details:', error);
        return throwError(() => new Error('Failed to fetch course details'));
      })
    );
  }

  getCourseByIdSimple(id: number): Observable<CourseDetail> {
    return this.get<Course[]>(`/courses`).pipe(
      map(courses => {
        const course = courses.find(c => c.id === id);
        if (!course) {
          throw new Error(`Course with id ${id} not found`);
        }
        
        return {
          ...course,
          materials: []
        } as CourseDetail;
      }),
      catchError(error => {
        console.error('Error fetching course:', error);
        return throwError(() => new Error('Failed to fetch course'));
      })
    );
  }

  createCourse(course: Course): Observable<Course> {
    return this.post<Course>(`/courses`, course);
  }

  updateCourse(id: number, course: Course): Observable<Course> {
    return this.put<Course>(`/courses/${id}`, course);
  }

  deleteCourse(id: number): Observable<any> {
    return this.delete<any>(`/courses/${id}`);
  }



  private loadReservations() {
    return JSON.parse(localStorage.getItem('reservations') || '[]');
  }

    


  reserveSeat(courseId: number, userEmail: string): boolean {
     let courses = JSON.parse(localStorage.getItem('courses') || '[]');
       let course = courses.find((c: any) => c.id === courseId);
 
       if (!course.waitingList) {
         course.waitingList = [];
      }
        if (course && course.seats > 0) {
      //  course.seats--;
        localStorage.setItem('courses', JSON.stringify(courses));
        let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
       reservations.push({ courseId, userEmail,  status: 'pending' });
       localStorage.setItem('reservations', JSON.stringify(reservations));
       this.reservationsSubject.next(reservations);
          

          this.notificationService.addNotification({
         type: 'course_registration',
          message: `${userEmail} booked a seat in ${course.name}`,
         status: 'pending',
          userId: userEmail,
         courseId: courseId.toString()
         });

    return true;
  }else {
    if (!course.waitingList.includes(userEmail)) {
      course.waitingList.push(userEmail);
      localStorage.setItem('courses', JSON.stringify(courses));

      let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
      notifications.push({
        message: `${userEmail} added to waiting list for ${course.name}`,
        timestamp: new Date()
      });
      localStorage.setItem('notifications', JSON.stringify(notifications));
    }}
  return false;
}




cancelSeat(courseId: number, userEmail: string): boolean {
  let courses = JSON.parse(localStorage.getItem('courses') || '[]');
  let course = courses.find((c: any) => c.id === courseId);

   if (!course.waitingList) {
    course.waitingList = [];
  }

  if (course) {
    let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');

   if (course.waitingList.length > 0) {

    const nextUser = course.waitingList.shift(); 
    localStorage.setItem('courses', JSON.stringify(courses));
    reservations = reservations.filter((r: any) => !(r.courseId === courseId && r.userEmail === userEmail));
    reservations.push({ courseId, userEmail: nextUser,status:'pending' });
    localStorage.setItem('reservations', JSON.stringify(reservations));
    this.reservationsSubject.next(reservations);

    let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications.push({
      message: `${userEmail} canceled seat in ${course.name}. Seat given to ${nextUser}`,
      timestamp: new Date(),
      read: false
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));

  } else {
    course.seats++; 

    localStorage.setItem('courses', JSON.stringify(courses));

     let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    reservations = reservations.filter((r: any) => !(r.courseId === courseId && r.userEmail === userEmail));
    localStorage.setItem('reservations', JSON.stringify(reservations));
    this.reservationsSubject.next(reservations);
     

    let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifications.push({
      message: `${userEmail} canceled a seat in ${course.name}`,
      timestamp: new Date()
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
  }
    return true;
  

}
  return false;
}

isReserved(courseId: number, userEmail: string): boolean {
  let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
  return reservations.some((r: any) => r.courseId === courseId && r.userEmail === userEmail && r.status==='pending');
}



getSubscribers(): { userEmail: string; courseId: number; courseName: string; status: 'pending' | 'accepted' | 'declined' }[] {
  let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
  let courses = JSON.parse(localStorage.getItem('courses') || '[]');

  return reservations.map((r: any) => {
    const course = courses.find((c: any) => c.id === r.courseId);
    return {
      userEmail: r.userEmail,
      courseId: r.courseId,
      courseName: course ? course.name : 'Unknown Course',
      status: r.status || 'pending'
    };
  });
}
}

