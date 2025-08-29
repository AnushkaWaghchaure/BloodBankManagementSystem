import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-eventandcollaboration',
  standalone: true,
  imports: [RouterModule],   // ✅ add RouterModule for routerLink
  templateUrl: './eventandcollaboration.component.html',
  styleUrls: ['./eventandcollaboration.component.css']
})
export class EventandcollaborationComponent { }
