import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Course } from './course.service';

const PLAN_KEY = 'plan';

@Injectable({ providedIn: 'root' })
export class PlanService {
  // Read the saved plan, or an empty list if nothing is saved yet
  async getPlan(): Promise<Course[]> {
    const result = await Preferences.get({ key: PLAN_KEY });
    if (result.value) {
      return JSON.parse(result.value);
    }
    return [];
  }

  // Add a course unless it is already in the plan
  async addCourse(course: Course): Promise<void> {
    const plan = await this.getPlan();
    for (const saved of plan) {
      if (saved.id === course.id) {
        return;
      }
    }
    plan.push(course);
    await this.savePlan(plan);
  }

  async removeCourse(id: string): Promise<void> {
    const plan = await this.getPlan();
    const newPlan = plan.filter(course => course.id !== id);
    await this.savePlan(newPlan);
  }

  private async savePlan(plan: Course[]): Promise<void> {
    await Preferences.set({ key: PLAN_KEY, value: JSON.stringify(plan) });
  }
}
