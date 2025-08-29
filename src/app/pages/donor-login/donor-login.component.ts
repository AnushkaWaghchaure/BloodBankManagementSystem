import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-donor-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterLink],
  templateUrl: './donor-login.component.html',
  styleUrls: ['./donor-login.component.css']
})
export class DonorLoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    // Login form
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

//  onLogin() {
//   if (this.loginForm.valid) {
//     this.http.post<{ success: boolean, isAdmin: boolean }>(
//       "http://localhost:5598/donor-login", 
//       this.loginForm.value
//     ).subscribe({
//       next: (res) => {
//         if (res.success) {
//           if (res.isAdmin) {
//             alert("Admin Login Successful!");
//             this.router.navigate(['/admin-dashboard']);
//           } else {
//             localStorage.setItem("donorEmail", this.loginForm.value.email);
//             alert("Donor Login Successful!");
//             this.router.navigate(['/donor-dashboard']);
//           }
//         } else {
//           alert("Invalid email or password!");
//         }
//       },
//       error: () => alert("Server error during login!")
//     });
//   } else {
//     alert("Please enter valid login details!");
//   }
// }
onLogin() {
  if (this.loginForm.valid) {
    this.http.post<{ success: boolean, isAdmin: boolean }>(
      "http://localhost:5598/donor-login",
      this.loginForm.value
    ).subscribe({
      next: (res) => {
        if (res.success) {
          if (res.isAdmin) {
            alert("Admin Login Successful!");
            localStorage.setItem("currentuser","ADMIN");
            this.router.navigate(['/admin-dashboard']);
          } else {
            localStorage.setItem("donorEmail", this.loginForm.value.email);
            localStorage.setItem("currentuser","DONOR");
            alert("Donor Login Successful!");
            this.router.navigate(['/donor-dashboard']);
          }
        } else {
          alert("Invalid email or password!");
        }
      },
      error: (err) => {
        console.error("Login error:", err); // 👈 log the real error
        alert("Server error during login!");
      }
    });
  } else {
    alert("Please enter valid login details!");
  }
}

}
