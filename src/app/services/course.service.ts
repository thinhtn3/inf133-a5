import { Injectable } from '@angular/core';

const BASE_URL = 'https://anteaterapi.com/v2/rest';

// The fields of a course that the app uses
export interface Course {
  id: string;
  department: string;
  courseNumber: string;
  title: string;
  minUnits: number;
  maxUnits: number;
  description: string;
  prerequisiteText: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  // Search by department, and by course number if one is given
  async searchCourses(department: string, courseNumber: string): Promise<Course[]> {
    let url = BASE_URL + '/courses?department=' + encodeURIComponent(department);
    if (courseNumber) {
      url = url + '&courseNumber=' + encodeURIComponent(courseNumber);
    }
    const response = await fetch(url);
    const json = await response.json();
    return json.data;
  }

  // Ids can contain "&" (like I&CSCI33), so encode them
  async getCourse(id: string): Promise<Course> {
    const response = await fetch(BASE_URL + '/courses/' + encodeURIComponent(id));
    const json = await response.json();
    return json.data;
  }
}
