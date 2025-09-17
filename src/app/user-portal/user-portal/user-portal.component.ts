import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { NotificationService } from '../../Services/notification.service';

@Component({
  selector: 'app-user-portal',
  templateUrl: './user-portal.component.html',
  styleUrl: './user-portal.component.scss'
})
export class UserPortalComponent {
   @ViewChild('notificationDrawer') notificationDrawer!: MatSidenav;
  drawerOpened = false;

  constructor(private notificationService: NotificationService) {}

  ngOnInit() {
    this.notificationService.drawerState$.subscribe((open: boolean) => {
      this.drawerOpened = open;
    });
  }

  onDrawerClosed() {
    // keep service state in sync
    this.notificationService.toggleDrawer(false);
  }
}
