import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notification } from '../models/notification';

@Injectable({ providedIn: 'root' })
export class NotificationService {
    markAsRead(id: any) {
    throw new Error('Method not implemented.');
  }
  private storageKey = 'notifications';
  private notifications: Notification[] = [];
  private notifSubject = new BehaviorSubject<Notification[]>([]);
  private drawerState = new BehaviorSubject<boolean>(false);

  constructor() {
    this.notifications = this.readFromStorage();
    this.notifSubject.next(this.notifications);
  }

  private readFromStorage(): Notification[] {
    const raw = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    return raw.map((n: any) => ({
      ...n,
      createdAt: new Date(n.createdAt), // ensure Date object
    }));
  }

  private saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.notifications));
    this.notifSubject.next(this.notifications);
  }

  // 🔔 stream to subscribe in components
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
      createdAt: new Date(),
    };
    this.notifications.push(newNotif);
    this.saveToStorage();
  }

  updateNotificationStatus(id: string, status: 'pending' | 'accepted' | 'declined') {
    const idx = this.notifications.findIndex(n => n.id === id);
    if (idx > -1) {
      this.notifications[idx].status = status;
      this.saveToStorage();
    }
  }

  toggleDrawer(open: boolean) {
    this.drawerState.next(open);
  }
}
