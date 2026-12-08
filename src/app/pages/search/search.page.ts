import { ChangeDetectorRef, Component } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { Course, CourseService } from '../../services/course.service';
import { PlanService } from '../../services/plan.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false,
})
export class SearchPage {
  departments = ['COMPSCI', 'I&C SCI', 'IN4MATX', 'STATS', 'MATH', 'WRITING'];
  department = 'COMPSCI';
  courseNumber = '';
  courses: Course[] = [];
  searched = false;
  loading = false;
  error = '';

  constructor(
    private courseService: CourseService,
    private planService: PlanService,
    private toastController: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  async search() {
    this.loading = true;
    this.error = '';
    try {
      this.courses = (await this.courseService.searchCourses(this.department, this.courseNumber)) || [];
    } catch (e) {
      this.courses = [];
      this.error = 'Could not load courses. Check your connection and try again.';
    }
    this.loading = false;
    this.searched = true;
    // No zone.js, so tell Angular to redraw
    this.cdr.markForCheck();
  }

  // Save the course to the plan and show a toast
  async savePlan(course: Course) {
    const plan = await this.planService.getPlan();
    let message = 'Saved ' + course.title;
    for (const saved of plan) {
      if (saved.id === course.id) {
        message = 'Already in your plan';
      }
    }
    await this.planService.addCourse(course);
    await this.showToast(message);
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({ message, duration: 1500, position: 'bottom' });
    await toast.present();
  }
}
