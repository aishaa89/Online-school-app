import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseDetail, CourseMaterial } from '../../models/data-model';
import { CoursesService } from '../../Services/courses.service';

@Component({
  selector: 'app-course-details',
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.scss']
})
export class CourseDetailsComponent implements OnInit {
  course!: CourseDetail;
  isLoading = true;
  errorMessage: string = '';
  sortedMaterials: CourseMaterial[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private coursesService: CoursesService
  ) { }

  ngOnInit(): void {
    this.loadCourseDetails();
  }

  loadCourseDetails(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    const courseId = Number(this.route.snapshot.paramMap.get('id'));
    
    this.coursesService.getCourseById(courseId).subscribe({
      next: (courseDetail) => {
        this.course = courseDetail;
        this.sortedMaterials = courseDetail.materials;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading course details:', error);
        this.errorMessage = 'Failed to load course details. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/user/courses']);
  }

  buyCourse(): void {
    this.router.navigate(['/user/']);
  }

  enrollCourse(): void {
    console.log('Enrolling in course:', this.course.name);
    alert(`You are now enrolled in "${this.course.name}"!`);
  }

  getMaterialsByType(type: string): CourseMaterial[] {
    return this.sortedMaterials.filter(material => material.type === type);
  }

  getTotalDuration(): number {
    if (!this.sortedMaterials.length) return 0;
    const videoMaterials = this.getMaterialsByType('video');
    const totalMinutes = videoMaterials.reduce((total, material) => total + (material.duration || 0), 0);
    return Math.round(totalMinutes / 60 * 10) / 10; // Convert to hours with 1 decimal
  }

  getMaterialsCount(): number {
    return this.sortedMaterials.length;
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

  getMaterialInfo(material: CourseMaterial): string {
    switch (material.type) {
      case 'video': return material.duration ? `${material.duration} min` : 'Video';
      case 'document': return material.pages ? `${material.pages} pages` : 'Document';
      case 'quiz': return material.questions ? `${material.questions} questions` : 'Quiz';
      case 'assignment': return 'Assignment';
      default: return '';
    }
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