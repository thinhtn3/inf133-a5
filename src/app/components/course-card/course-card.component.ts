import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class CourseCardComponent {
  @Input() course!: Course;
  @Input() buttonText = 'View';
  @Output() buttonClick = new EventEmitter<void>();
}
