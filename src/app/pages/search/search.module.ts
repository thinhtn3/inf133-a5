import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { SearchPageRoutingModule } from './search-routing.module';
import { CourseCardComponent } from '../../components/course-card/course-card.component';

import { SearchPage } from './search.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchPageRoutingModule,
    CourseCardComponent
  ],
  declarations: [SearchPage]
})
export class SearchPageModule {}
