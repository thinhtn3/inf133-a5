import { ChangeDetectorRef, Component } from '@angular/core';
import { AlertController } from '@ionic/angular/lazy';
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

  constructor(
    private planService: PlanService,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
  ) {}

  // Tabs keep pages alive, so reload the plan every time the tab opens
  async ionViewWillEnter() {
    this.plan = await this.planService.getPlan();
    this.cdr.markForCheck();
  }

  // Ask before removing
  async removeCourse(course: Course) {
    const alert = await this.alertController.create({
      header: 'Remove course?',
      message: 'Remove ' + course.title + ' from your plan?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Remove', role: 'destructive', handler: () => this.confirmRemove(course) },
      ],
    });
    await alert.present();
  }

  async confirmRemove(course: Course) {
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
