import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-donor-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule], 
  templateUrl: './donor-register.component.html',
  styleUrls: ['./donor-register.component.css']
})
export class DonorRegisterComponent {
  donorForm: FormGroup;
  captchaText: string = 'X7K9P'; 

   apiUrl = 'http://localhost:5598/insertdonordata';
  registerForm: any;
  constructor(private fb: FormBuilder ,  private http: HttpClient) {
    this.donorForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(18), Validators.max(65)]],
      gender: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.email]],
      state: ['', Validators.required],
      district: ['', Validators.required],
      address: [''],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      donartype: ['', Validators.required],
bloodGroup: ['', Validators.required],   // ✅ added
  available: ['', Validators.required],    // ✅ added
      password: ['', [Validators.required, Validators.minLength(6)]],
      captcha: ['', Validators.required]
    });
  }


onSubmit() {
  if (this.donorForm.invalid) {
    alert("Please fill all required fields!");
    return;
  }

  // ✅ Static captcha text
  const staticCaptcha = "7X9PQ";
  const enteredCaptcha = this.donorForm.get("captcha")?.value;

  if (enteredCaptcha !== staticCaptcha) {
    alert("Captcha is incorrect!");
    return;
  }

  // ✅ If captcha matches → call backend
  this.http.post(this.apiUrl, this.donorForm.value)
    .subscribe({
      next: (response) => {
        alert("Donor Registered Successfully!");
        this.donorForm.reset();
      },
      error: (err) => {
        console.error(err);
        alert("Error while registering donor!");
      }
    });
}


}
