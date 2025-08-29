import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DonationType {
  name: string;
  description: string;
  whoCanDonate: string;
  userFor: string;
  lastsFor: string;
  donationTime: string;
  donationFrequency: string;
  image: string;
}

@Component({
  selector: 'app-donation-types',
  standalone: true,              // standalone component
  imports: [CommonModule],       // needed for *ngFor and bindings
  templateUrl: './donation-types.component.html',
  styleUrls: ['./donation-types.component.css']
})
export class DonationTypesComponent implements OnInit {

  donationTypes: DonationType[] = [
    {
      name: 'Whole Blood',
      description: 'Blood collected straight from the donor into a blood bag and mixed with an anticoagulant is called whole blood. This collected whole blood is then centrifuged and red cell, platelets and plasma are separated. The separated red cells are mixed with a preservative to be called packed red blood cells.',
      whoCanDonate: 'You need to be 18-65 years old, weight 45kg or more and be fit and healthy.',
      userFor: 'Correction of severe anemia in a number of conditions and blood loss in case of childbirth, surgery or trauma settings.',
      lastsFor: 'Red cells can be stored for 42 days at 2-6°C.',
      donationTime: '15-30 minutes to donate, including the pre-donation check-up.',
      donationFrequency: 'Male donors: 90 days, Female donors: 120 days.',
      image: 'red-blood-cells.png'
    },
    {
      name: 'Plasma',
      description: 'Used for bleeding patients with coagulation factor deficiency such as hemophilia A and B, von Willebrand disease etc. Also used in cases of blood loss due to trauma.',
      whoCanDonate: 'Criteria similar to whole blood donation apply.',
      userFor: 'Plasma therapy in bleeding disorders and trauma.',
      lastsFor: 'Plasma after separation if frozen below -30°C can be stored up to one year.',
      donationTime: '15-30 minutes to donate including pre-donation check-up.',
      donationFrequency: 'Similar to red cell donation.',
      image: 'plasma.jpeg'
    },
    {
      name: 'Platelets',
      description: 'These are cellular elements in blood which wedge together to help to clot and reduce bleeding. Always in high demand, vital for people with low platelet count, like hematology and cancer patients.',
      whoCanDonate: 'One can donate whole blood from which the blood centre will separate platelets from other components, or via apheresis. Weight >50kg, platelet count >1,50,000/μL, negative infectious markers.',
      userFor: 'Conditions with very low platelet count such as Cancer, blood diseases, trauma, dengue etc.',
      lastsFor: 'Can be stored for 5 days at 20-24°C.',
      donationTime: '45-60 minutes to donate; 2-3 hours for pre-donation screening.',
      donationFrequency: 'Typically every 2-7 days, max 24 times per year.',
      image: 'platelets.jpeg'
    }
  ];

  selectedDonation: DonationType = this.donationTypes[0]; // default selection

  constructor() { }

  ngOnInit(): void { }

  selectDonation(donation: DonationType) {
    this.selectedDonation = donation;
  }

}
