import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule
  ]
})
export class DashboardComponent implements OnInit {

  router = inject(Router);
  http = inject(HttpClient);

  loggedInUser: string = localStorage.getItem('loggedInUser') || 'User';

  users: any[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.http.get("http://localhost:9096/v1/user/fetchAll").subscribe({
      next: (res: any) => {
        console.log("Users fetched: ", res);

        // If API returns list directly
        this.users = res;

        // If API returns {status, data}
        // this.users = res.data;

        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error fetching users", err);
        this.errorMessage = "Failed to load users.";
        this.isLoading = false;
      }
    });
  }

  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }
}
