import { ChangeDetectorRef, Component } from '@angular/core';
import { Course } from '../../services/course.service';
import { PlanService } from '../../services/plan.service';

@Component({
  selector: 'app-plan',
  templateUrl: './plan.page.html',
  styleUrls: ['./plan.page.scss'],
  standalone: false,
})
export class PlanPage {
  plan: Course[] = [];

  constructor(private planService: PlanService, private cdr: ChangeDetectorRef) {}

  // Tabs keep pages alive, so reload the plan every time the tab opens
  async ionViewWillEnter() {
    this.plan = await this.planService.getPlan();
    this.cdr.markForCheck();
  }

  async removeCourse(course: Course) {
    await this.planService.removeCourse(course.id);
    this.plan = await this.planService.getPlan();
    this.cdr.markForCheck();
  }

  getTotalUnits(): number {
    let total = 0;
    for (const course of this.plan) {
      total = total + course.minUnits;
    }
    return total;
  }
}
