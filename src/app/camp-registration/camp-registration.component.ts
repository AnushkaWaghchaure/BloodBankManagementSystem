import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-camp-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './camp-registration.component.html',
  styleUrls: ['./camp-registration.component.css']
})
export class CampRegistrationComponent {
  campForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.campForm = this.fb.group({
      organizerType: ['', Validators.required],
      organizerName: ['', Validators.required],
      contactPerson: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required],
      notes: ['']
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.campForm.valid) {
      console.log('Camp Request Sent:', this.campForm.value);
      alert('Your camp request has been sent to admin! ✅');
      this.campForm.reset();
      this.submitted = false;
    }
  }
}
