import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, DatePipe],   // <-- DatePipe used in template
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  today = new Date();
  name = 'Sunita Khatiwada';           // <-- put your name here
}
