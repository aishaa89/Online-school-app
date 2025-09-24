export interface Notification {
    id: string;
    type: 'course_registration' | 'course_purchase' | 'admin_response';
    message: string;
    status: 'pending' | 'accepted' | 'declined';
    userId: string;
    courseId: string;
    createdAt: string | Date;
    recipient: 'admin' | 'user'; 
}