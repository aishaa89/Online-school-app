import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { Notification } from '../models/notification';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  markAsRead(id: any) {
    throw new Error('Method not implemented.');
  }
  private notifSubject = new Subject<void>();
  private drawerState = new BehaviorSubject<boolean>(false);

  private storageKey = 'notifications';
  private notifications: Notification[] = []; // ✅ keep in-memory

  constructor() {
    // ✅ load existing notifications on service start
    this.notifications = this.readFromStorage();
  }

  private readFromStorage(): Notification[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private saveToStorage(notifs: Notification[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(notifs));
  }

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
      id: Date.now().toString(),
      createdAt: new Date()
    };

    this.notifications.push(newNotif);
    this.saveToStorage(this.notifications);

    this.notifSubject.next(); // 🔔 triggers update in component
  }

  updateNotificationStatus(id: string, status: 'pending' | 'accepted' | 'declined') {
    const idx = this.notifications.findIndex(n => n.id === id);
    if (idx > -1) {
      this.notifications[idx].status = status;
      this.saveToStorage(this.notifications);
      this.notifSubject.next();
    }
  }

  toggleDrawer(open: boolean) {
    this.drawerState.next(open);
  }
}

