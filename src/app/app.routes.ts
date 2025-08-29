import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { DonorRegisterComponent } from './pages/donor-register/donor-register.component';
import { DonorLoginComponent } from './pages/donor-login/donor-login.component';
import { DonorDashboardComponent } from './pages/donor-dashboard/donor-dashboard.component';
import { BloodAvailabilityComponent } from './pages/blood-availability/blood-availability.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { CampRegistrationComponent } from './camp-registration/camp-registration.component';

export const routes: Routes = [
    {path: '' , component: HomeComponent},
    { path: 'about', component: AboutComponent, title: 'About Us' },
         { path: 'donor-login', component: DonorLoginComponent} ,
     { path: 'donor-register', component: DonorRegisterComponent },
       { path: '', redirectTo: 'donor-login', pathMatch: 'full' },
    { path: 'donor-dashboard', component: DonorDashboardComponent },
     { path: '', redirectTo: 'donor-login', pathMatch: 'full' },
     {path:'blood-availability' ,component: BloodAvailabilityComponent},
     {path:'admin-login' , component:AdminLoginComponent},
     {path:'admin-dashboard' , component:AdminDashboardComponent},
       { path: 'register-camp', component: CampRegistrationComponent }, // new route
     { path: '**', redirectTo: '' }, // fallback to Home
];

