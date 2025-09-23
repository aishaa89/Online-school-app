import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-enrollment-course',
  templateUrl: './enrollment-course.component.html',
  styleUrl: './enrollment-course.component.scss'
})
export class EnrollmentCourseComponent {
  courseId: number | null = null;
  course: any;

  constructor(private _router:ActivatedRoute){}

    ngOnInit() {
    this.courseId = Number(this._router.snapshot.paramMap.get('id'));
     console.log(this.courseId);
     
    let courses = JSON.parse(localStorage.getItem('courses') || '[]');
    this.course = courses.find((c: any) => c.id == this.courseId);
   
    if (this.course) {
      this.course.videos = ["Intro.mp4", "Chapter1.mp4", "Chapter2.mp4"];
      this.course.materials = ["Slides.pdf", "Notes.docx"];
    }
    
  }

}
