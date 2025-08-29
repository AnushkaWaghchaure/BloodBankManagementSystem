import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-blood-availability',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './blood-availability.component.html',
  styleUrls: ['./blood-availability.component.css']
})
export class BloodAvailabilityComponent {
  @Output() filteredDonors = new EventEmitter<any[]>(); 

  searchForm: FormGroup;

  // ✅ States List
  states: string[] = [
    'Maharashtra', 'Gujarat', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Rajasthan'
  ];

  districts: any = {
    Maharashtra: ['Pune', 'Mumbai', 'Nagpur', 'Nashik', 'Aurangabad', 'Ahmednagar'],
    Gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    Delhi: ['North Delhi', 'South Delhi', 'East Delhi', 'West Delhi'],
    Karnataka: ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra'],
    Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Ajmer']
  };

  filteredDistricts: string[] = [];
  bloodGroups: string[] = [ 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-' ];

  donors: any[] = [];
  searched = false;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.searchForm = this.fb.group({
      state: [''],
      district: [''],
      bloodGroup: ['']
    });
  }

  onStateChange(event: any) {
    const selectedState = event.target.value;
    this.filteredDistricts = this.districts[selectedState] || [];
    this.searchForm.patchValue({ district: '' });
  }

  // ✅ Get donors from Spring Boot API
  onSearch() {
    const { state, district, bloodGroup } = this.searchForm.value;

    this.http.get<any[]>('http://localhost:5598/donors').subscribe({
      next: (data) => {
        this.donors = data.filter(d =>
          (!state || d.state === state) &&
          (!district || d.district === district) &&
          (!bloodGroup || d.bloodGroup === bloodGroup)
        );
        this.filteredDonors.emit(this.donors);
        this.searched = true;
      },
      error: (err) => {
        console.error('Error fetching donors:', err);
      }
    });
  }

  requestBlood(donor: any) {
    alert(`Request sent to ${donor.firstName} ${donor.lastName}`);
  }
}
