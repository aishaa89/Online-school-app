import { Component, OnInit } from '@angular/core';
import { Notification } from '../../models/notification';
import { NotificationService } from '../../Services/notification.service';
import { Router } from '@angular/router';
import { AuthServiceService } from '../../Services/auth-service.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  mobileMenuOpen = false;
  unreadCount = 0
  isLoggedIn = true; 
  user: any = null;

  constructor(private notificationService: NotificationService,
    private router:Router,
  private _AuthServiceService:AuthServiceService) {}
  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.isLoggedIn = true;
    }
  }
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

   toggleNotifications() {
    this.notificationService.toggleDrawer(true);
  }




goToLogin() {
  this.router.navigate(['auth/login']);
  console.log("ayjjfg");
  
}

goToCourses() {
  this.router.navigate(['/user/courses']);
}

goToReservedCourses() {
  this.router.navigate(['/user/reservedCourses']);
}

logout() {
  this._AuthServiceService.logout();
  this.isLoggedIn = false;
  this.router.navigate(['/user/home']);
}

}