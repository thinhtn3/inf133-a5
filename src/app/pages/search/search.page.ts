import { ChangeDetectorRef, Component } from '@angular/core';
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

  constructor(
    private courseService: CourseService,
    private planService: PlanService,
    private cdr: ChangeDetectorRef
  ) {}

  async search() {
    this.loading = true;
    this.courses = await this.courseService.searchCourses(this.department, this.courseNumber);
    this.loading = false;
    this.searched = true;
    // No zone.js, so tell Angular to redraw
    this.cdr.markForCheck();
  }

  // Save the course to the plan
  async savePlan(course: Course) {
    await this.planService.addCourse(course);
  }
}
