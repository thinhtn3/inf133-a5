import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class CourseCardComponent {
  @Input() course!: Course;
  @Input() buttonText = '';
  @Input() buttonColor = 'secondary';
  @Output() buttonClick = new EventEmitter<void>();
  expanded = false;

  toggle() {
    this.expanded = !this.expanded;
  }
}
