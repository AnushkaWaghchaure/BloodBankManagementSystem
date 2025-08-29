import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ServiceItem {
  title: string;
  icon: string;
}

@Component({
  selector: 'app-our-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-services.component.html',
  styleUrls: ['./our-services.component.css']
})
export class OurServicesComponent {
  services: ServiceItem[] = [
    {
      title: 'Blood Availability Search',
      icon: 'search.png',
    },
    {
      title: 'Blood Center Directory',
      icon: 'directory.png',
    },
    {
      title: 'Blood Donation Camps',
      icon: 'camp.png',
    },
    {
      title: 'Donor Login',
      icon: 'login.png',
    },
    {
      title: 'Register Voluntary Blood Camp',
      icon: 'register.png',
    }
  ];
}
