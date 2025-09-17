import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.scss']
})
export class AdminSidebarComponent implements OnInit {
  isSidebarOpenMobile: boolean = false;
  isCollapsed: boolean = false;
  notificationCount: number = 0;

  ngOnInit(): void {
    this.getUnreadNotificationsCount();
  }

  toggleSidebarMobile() {
    this.isSidebarOpenMobile = !this.isSidebarOpenMobile;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }

  getUnreadNotificationsCount(): void {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const notifications = JSON.parse(stored);
      this.notificationCount = notifications.filter((n: any) => !n.read).length;
    }
  }
}
