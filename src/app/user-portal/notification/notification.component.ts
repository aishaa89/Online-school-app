import { Component } from '@angular/core';
import { NotificationService } from '../../Services/notification.service';
import { Notification } from '../../models/notification';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class UserNotificationComponent {
notifications: Notification[] = [];

  // ⚡ Example: logged-in user email (you can adapt to your auth system)
  currentUserEmail = localStorage.getItem('userEmail') || '';

  constructor(private notificationService: NotificationService) {
    this.loadNotifications();

    this.notificationService.notificationsStream().subscribe(() => {
      this.loadNotifications();
    });
  }

  private loadNotifications() {
    this.notifications = this.notificationService
      .getAllNotifications()
      // ✅ filter by logged-in user
      .filter(n => n.userId === this.currentUserEmail && n.recipient === 'user')
      // ✅ sort latest first
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  closeDrawer() {
    this.notificationService.toggleDrawer(false);
  }
}
