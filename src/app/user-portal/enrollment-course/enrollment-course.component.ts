import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CourseMaterial } from '../../models/data-model';
import { CoursesService } from '../../Services/courses.service';



@Component({
  selector: 'app-enrollment-course',
  templateUrl: './enrollment-course.component.html',
  styleUrl: './enrollment-course.component.scss'
})
export class EnrollmentCourseComponent {
  courseId: number | null = null;
  course: any;
  sortedMaterials: CourseMaterial[] = [];

  constructor(private _router:ActivatedRoute,private coursesService:CoursesService){}

    ngOnInit() {
    this.courseId = Number(this._router.snapshot.paramMap.get('id'));
     console.log(this.courseId);
     
    let courses = JSON.parse(localStorage.getItem('courses') || '[]');
    this.course = courses.find((c: any) => c.id == this.courseId);
   
    if (this.course) {
      this.course.videos = ["Intro.mp4", "Chapter1.mp4", "Chapter2.mp4"];
      this.course.materials = ["Slides.pdf", "Notes.docx"];
    }


     this.coursesService.getCourseById(this.courseId).subscribe({
      next: (courseDetail) => {
        this.course = courseDetail;
        this.sortedMaterials = courseDetail.materials;
   
      },
      error: (error) => {
        console.error('Error loading course details:', error);
      
      }
    });
    
  }



    getProgressPercentage(): number {
    if (!this.sortedMaterials.length) return 0;
    const completedCount = this.sortedMaterials.filter(m => m.completed).length;
    return (completedCount / this.sortedMaterials.length) * 100;
  }

  getProgressColor(): string {
    const percentage = this.getProgressPercentage();
    if (percentage >= 80) return 'progress-success';
    if (percentage >= 50) return 'progress-warning';
    return 'progress-danger';
  }


    getCompletedCount(): number {
    return this.sortedMaterials.filter(m => m.completed).length;
  }

      getMaterialsByType(type: string): CourseMaterial[] {
    return this.sortedMaterials.filter(material => material.type === type);
  }


  
  getMaterialIcon(type: string): string {
    switch (type) {
      case 'video': return 'fas fa-video';
      case 'document': return 'fas fa-file-alt';
      case 'quiz': return 'fas fa-question-circle';
      case 'assignment': return 'fas fa-tasks';
      default: return 'fas fa-file';
    }
  }

    getAssignmentDeadline(index: number): string {
    const deadlines = [
      'Next Monday',
      'In 2 weeks',
      'End of month',
      'No deadline',
      'Flexible'
    ];
    return deadlines[index % deadlines.length];
  }

}
