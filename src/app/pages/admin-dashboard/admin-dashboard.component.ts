// import { CommonModule } from '@angular/common';
// import { HttpClient } from '@angular/common/http';
// import { Component, OnInit } from '@angular/core';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-admin-dashboard',
//   standalone: true,
//   imports: [CommonModule, FormsModule , ReactiveFormsModule],
//   templateUrl: './admin-dashboard.component.html',
//   styleUrl: './admin-dashboard.component.css'
// })


// export class AdminDashboardComponent implements OnInit {
//   donors: any[] = [];

//   constructor(private http: HttpClient) {}

//   ngOnInit(): void {
//     this.loadDonors();
//   }

//   // ✅ Fetch all donors
//   loadDonors() {
//     this.http.get<any[]>('http://localhost:5598/donors').subscribe(
//       (data) => this.donors = data,
//       (error) => console.error('Error fetching donors:', error)
//     );
//   }

//   // ✅ Delete donor by ID
//   deleteDonor(id: number) {
//     if (confirm('Are you sure you want to delete this donor?')) {
//       this.http.delete(`http://localhost:5598/donor/${id}`).subscribe(
//         () => {
//           alert('Donor deleted successfully');
//           this.loadDonors(); // Refresh table after deletion
//         },
//         (error) => console.error('Error deleting donor:', error)
//       );
//     }
//   }
// }

import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  donors: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDonors();
  }

  // ✅ Fetch all donors
  loadDonors() {
    this.http.get<any[]>('http://localhost:5598/donors').subscribe(
      (data) => this.donors = data,
      (error) => console.error('Error fetching donors:', error)
    );
  }

  // ✅ Delete donor by ID
  deleteDonor(id: number) {
    if (confirm('Are you sure you want to delete this donor?')) {
      this.http.delete(`http://localhost:5598/donor/${id}`).subscribe(
        () => {
          alert('Donor deleted successfully');
          this.loadDonors(); // Refresh table after deletion
        },
        (error) => console.error('Error deleting donor:', error)
      );
    }
  }
}
