import { Component } from '@angular/core';
import { NotificationService } from '../../Services/notification.service';
import { Notification } from '../../models/notification';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {
    this.notifications = this.notificationService.getAllNotifications();
    this.notificationService.notificationsStream().subscribe(() => {
      this.notifications = this.notificationService.getAllNotifications();
    });
  }

  closeDrawer() {
    this.notificationService.toggleDrawer(false);
  }
}
