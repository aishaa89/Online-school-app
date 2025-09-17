import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notification',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationComponent implements OnInit {
  notifications: any[] = [];

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const parsed = JSON.parse(stored);
      const isNew = parsed.length > this.notifications.length;

      this.notifications = parsed;

      if (isNew) {
        setTimeout(() => {
          const lastCard = document.querySelector('.notification-card:last-child');
          if (lastCard) {
            lastCard.classList.add('pop-in');
            setTimeout(() => {
              lastCard.classList.remove('pop-in');
            }, 500); // تقصير المدة شوية
          }
        }, 100);
      }
    }
  }

  markAsRead(index: number): void {
    this.notifications[index].read = true;
    this.saveNotifications();
  }

  deleteNotification(index: number): void {
    this.notifications.splice(index, 1);
    this.saveNotifications();
  }

  saveNotifications(): void {
    localStorage.setItem('notifications', JSON.stringify(this.notifications));
  }
}
