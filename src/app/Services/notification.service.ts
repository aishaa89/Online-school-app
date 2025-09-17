import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { Notification } from '../models/notification';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifications: Notification[] = [
    { id: '1',
    type: 'course_purchase',
    message: 'User A bought Course X',
    status: 'pending',
    userId: 'userA',
    courseId: 'courseX',
    createdAt: new Date()
   },
    { id: '2',
    type: 'course_registration',
    message: 'User A registered for Course Y',
    status: 'pending',
    userId: 'userA',
    courseId: 'courseY',
    createdAt: new Date()
   }
  ];

  private notifSubject = new Subject<void>();
  private drawerState = new BehaviorSubject<boolean>(false);

  notificationsStream() {
    return this.notifSubject.asObservable();
  }

  drawerState$ = this.drawerState.asObservable();

  getAllNotifications(): Notification[] {
    return this.notifications;
  }

  addNotification(n: Omit<Notification, 'id' | 'createdAt'>) {
  const newNotif: Notification = {
    ...n,
    id: Date.now().toString(),  // simple unique ID
    createdAt: new Date()
  };
  this.notifications.push(newNotif);
  this.notifSubject.next();
}

  toggleDrawer(open: boolean) {
    this.drawerState.next(open);
  }
}
