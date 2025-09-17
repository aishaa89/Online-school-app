import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.scss']
})
export class AdminSidebarComponent {
  isSidebarOpenMobile: boolean = false;
  isCollapsed: boolean = false;

  toggleSidebarMobile() {
    this.isSidebarOpenMobile = !this.isSidebarOpenMobile;
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
