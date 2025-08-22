import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class NotificationService {
    @OnEvent('task.assigned')
    handleTaskAssigned(payload: any) {
        console.log(`Notification: Task "${payload.task.title}" assigned to ${payload.assignee.name}`);
    }

    @OnEvent('task.completed')
    handleTaskCompleted(payload: any) {
        console.log(`Notification: Task "${payload.task.title}" completed. Notify manager.`);
    }

    @OnEvent('comment.added')
    handleCommentAdded(payload: any) {
        console.log(`Notification: New comment on task "${payload.task.title}": ${payload.comment.content}`);
    }
}
