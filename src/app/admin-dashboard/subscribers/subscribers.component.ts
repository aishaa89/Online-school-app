import { Component, OnInit } from '@angular/core';
import { CoursesService } from '../../Services/courses.service';
import { NotificationService } from '../../Services/notification.service';

@Component({
  selector: 'app-subscribers',
  templateUrl: './subscribers.component.html',
  styleUrl: './subscribers.component.scss'
})
export class SubscribersComponent {
  subscribers: any[] = [];

  constructor(
    private coursesService: CoursesService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadSubscribers();
  }

  loadSubscribers() {
    this.subscribers = this.coursesService.getSubscribers();
  }

  updateStatus(subscriber: any, status: 'accepted' | 'declined') {
    // Update localStorage reservation status
    let reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    reservations = reservations.map((r: any) =>
      r.courseId === subscriber.courseId && r.userEmail === subscriber.userEmail
        ? { ...r, status }
        : r
    );
    localStorage.setItem('reservations', JSON.stringify(reservations));
      

      // ✅ Update course seats
  let courses = JSON.parse(localStorage.getItem('courses') || '[]');
  let course = courses.find((c: any) => Number(c.id) === Number(subscriber.courseId));

  if (course) {
    if (status === 'accepted') {
      if (course.seats > 0) {
        course.seats--; 
      }
    } 

    localStorage.setItem('courses', JSON.stringify(courses));
  }
    
    // Add notification for the user
    this.notificationService.addNotification({
      type: 'course_registration',
      message: `Your enrollment for ${subscriber.courseName} was ${status}`,
      status,
      userId: subscriber.userEmail,
      courseId: subscriber.courseId.toString(),
      recipient: 'user'
    });

    this.loadSubscribers();
  }
}
