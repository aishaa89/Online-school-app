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

  constructor(private notificationService: NotificationService) {
    this.loadUserNotifications();

    this.notificationService.notificationsStream().subscribe(() => {
      this.notifications = [...this.notificationService.getAllNotifications()];
    });
  }

  loadUserNotifications() {
    // ✅ filter only notifications sent to users
    this.notifications = this.notificationService
      .getAllNotifications()
      .filter(n => n.recipient === 'user');
  }

  closeDrawer() {
    this.notificationService.toggleDrawer(false);
  }
}
