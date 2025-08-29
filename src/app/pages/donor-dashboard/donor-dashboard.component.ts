// // import { CommonModule } from '@angular/common';
// // import { HttpClient, HttpClientModule } from '@angular/common/http';
// // import { Component, OnInit } from '@angular/core';
// // import { ActivatedRoute } from '@angular/router';
// // import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

// // @Component({
// //   selector: 'app-donor-dashboard',
// //   standalone: true,
// //   imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
// //   templateUrl: './donor-dashboard.component.html',
// //   styleUrls: ['./donor-dashboard.component.css']
// // })
// // export class DonorDashboardComponent implements OnInit {
// //   statusForm!: FormGroup;
  

// //   constructor(private fb: FormBuilder, private http: HttpClient) {}

// //   ngOnInit(): void {
// //     // get donorId from URL like /donor-dashboard/5
// // //    this.donorId = this.route.snapshot.paramMap.get('id');

// // // this.donorId=localStorage.getItem("currentuser");

// //     // create form
// //     this.statusForm = this.fb.group({
// //       bloodGroup: ['A+'],   // default value
// //       available: ['Yes']    // default value
// //     });
// //   }

// //  onUpdate() {
// //     const email = localStorage.getItem("donorEmail"); // ✅ Get logged-in donor email
// //     if (email) {
// //       this.http.put(`http://localhost:5598/updateDonorStatusByEmail/${email}`, this.statusForm.value)
// //         .subscribe({
// //           next: () => alert('Status updated successfully!'),
// //           error: () => alert('Error updating status!')
// //         });
// //     } else {
// //       alert("No donor email found, please login again!");
// //     }
// //   }
// // }
// import { CommonModule } from '@angular/common';
// import { HttpClient, HttpClientModule } from '@angular/common/http';
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-donor-dashboard',
//   standalone: true,
//   imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
//   templateUrl: './donor-dashboard.component.html',
//   styleUrls: ['./donor-dashboard.component.css']
// })
// export class DonorDashboardComponent implements OnInit {
//   statusForm!: FormGroup;

//   donor: any = null;         // ✅ to store donor profile
//   donationHistory: any[] = []; // ✅ to store history
//   showSection: 'status' | 'profile' | 'history' = 'status'; // toggle between views

//   constructor(private fb: FormBuilder, private http: HttpClient) {}

//   ngOnInit(): void {
//     this.statusForm = this.fb.group({
//       bloodGroup: ['A+'],
//       available: ['Yes']
//     });

//     const email = localStorage.getItem("donorEmail");
//     if (email) {
//       // ✅ Fetch donor profile
//       this.http.get(`http://localhost:5598/donor/profile/${email}`).subscribe((data: any) => {
//         this.donor = data;
//         // preload form with current status
//         this.statusForm.patchValue({
//           bloodGroup: data.bloodGroup,
//           available: data.available ? 'Yes' : 'No'
//         });
//       });

//       // ✅ Fetch donation history
//       this.http.get(`http://localhost:5598/donor/history/${email}`).subscribe((data: any) => {
//         this.donationHistory = data;
//       });
//     }
//   }

//   onUpdate() {
//     const email = localStorage.getItem("donorEmail");
//     if (email) {
//       this.http.put(`http://localhost:5598/updateDonorStatusByEmail/${email}`, this.statusForm.value)
//         .subscribe({
//           next: () => alert('Status updated successfully!'),
//           error: () => alert('Error updating status!')
//         });
//     }
//   }
// }


import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-donor-dashboard',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './donor-dashboard.component.html',
  styleUrls: ['./donor-dashboard.component.css']
})
export class DonorDashboardComponent implements OnInit {

  statusForm: FormGroup;
  showSection: string = 'status';
  donor: any;  
  donationHistory: any[] = [];

  donorEmail: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.statusForm = this.fb.group({
      bloodGroup: [''],
      available: [''],
      mobile: [''],
      email: [''],
      state: [''],
      district: [''],
      address: [''],
      pincode: ['']
    });
  }

  ngOnInit() {
    this.donorEmail = localStorage.getItem('donorEmail') || '';

    if (this.donorEmail) {
      // preload donor profile into form
      this.http.get(`http://localhost:5598/donor-profile/${this.donorEmail}`)
        .subscribe((data: any) => {
          this.donor = data;
          this.statusForm.patchValue({
            bloodGroup: data.bloodGroup,
            available: data.available ? 'Yes' : 'No',
            mobile: data.mobile,
            email: data.email,
            state: data.state,
            district: data.district,
            address: data.address,
            pincode: data.pincode
          });
        });
    }
  }

  onUpdate() {
    if (!this.donorEmail) return;

    this.http.put(`http://localhost:5598/updateDonorStatusByEmail/${this.donorEmail}`, this.statusForm.value)
      .subscribe({
        next: (res: any) => {
          alert('Status updated successfully!');
          this.donor = res;
        },
        error: (err) => console.error(err)
      });
  }

  // viewProfile() {
  //   if (!this.donorEmail) return;

  //   this.http.get(`http://localhost:5598/donor-profile/${this.donorEmail}`)
  //     .subscribe({
  //       next: (res: any) => {
  //         this.donor = res;
  //         this.showSection = 'profile';
  //       },
  //       error: (err) => console.error(err)
  //     });
  // }

 viewProfile() {
  if (!this.donorEmail) return;

  this.http.get(`http://localhost:5598/donor-profile/${this.donorEmail}`)
    .subscribe({
      next: (res: any) => {
        this.donor = res;
        this.showSection = 'profile';
      },
      error: (err) => {
        console.error('Error fetching profile:', err);
        alert('Could not load profile. Please try again.');
      }
    });
  }



  viewHistory() {
    if (!this.donor) return;

    this.http.get(`http://localhost:5598/donation-history/${this.donor.donorId}`)
      .subscribe({
        next: (res: any) => {
          this.donationHistory = res;
          this.showSection = 'history';
        },
        error: (err) => console.error(err)
      });
  }
}
