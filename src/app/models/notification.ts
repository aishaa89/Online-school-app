export interface Notification {
    id: string;
    type: 'course_registration' | 'course_purchase';
    message: string;
    status: 'pending' | 'accepted' | 'declined';
    userId: string;
    courseId: string;
    createdAt: Date;
}