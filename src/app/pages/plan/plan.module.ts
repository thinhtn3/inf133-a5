import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { PlanPageRoutingModule } from './plan-routing.module';
import { CourseCardComponent } from '../../components/course-card/course-card.component';

import { PlanPage } from './plan.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PlanPageRoutingModule,
    CourseCardComponent
  ],
  declarations: [PlanPage]
})
export class PlanPageModule {}
