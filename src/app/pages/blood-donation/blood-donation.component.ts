import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blood-donation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blood-donation.component.html',
  styleUrls: ['./blood-donation.component.css']
})
export class BloodDonationComponent {

  bloodTypes: string[] = ['A+', 'O+', 'B+', 'AB+', 'A-', 'O-', 'B-', 'AB-'];
  selectedType: string = 'A+';

  // Compatibility Data
  compatibility: any = {
    'A+': { take: ['O+', 'O-', 'A+', 'A-'], give: ['A+', 'AB+'] },
    'O+': { take: ['O+', 'O-'], give: ['O+', 'A+', 'B+', 'AB+'] },
    'B+': { take: ['O+', 'O-', 'B+', 'B-'], give: ['B+', 'AB+'] },
    'AB+': { take: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'], give: ['AB+'] },
    'A-': { take: ['O-', 'A-'], give: ['A-', 'A+', 'AB-', 'AB+'] },
    'O-': { take: ['O-'], give: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] },
    'B-': { take: ['O-', 'B-'], give: ['B-', 'B+', 'AB-', 'AB+'] },
    'AB-': { take: ['O-', 'A-', 'B-', 'AB-'], give: ['AB-', 'AB+'] },
  };

  selectType(type: string) {
    this.selectedType = type;
  }
}
