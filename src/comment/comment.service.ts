import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/task/entity/task.entity';
import { User } from 'src/users/entity/user.entity';
import { Repository } from 'typeorm';
import { Comment } from './entity/comment.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        @InjectRepository(Task) private readonly taskRepo: Repository<Task>,
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        @InjectRepository(Comment) private readonly commentRepo: Repository<Comment>,
        private readonly eventEmitter: EventEmitter2) { }

    async addComment(dto: CreateCommentDto) {
        const user = await this.userRepo.findOneBy({ id: dto.author });
        const task = await this.taskRepo.findOne({ where: { id: dto.task }, relations: ['assignee', 'comments'] });

        if (!user) throw new Error('Assignee not found');
        if (!task) throw new Error('Project not found');

        const comment = this.commentRepo.create({
            content: dto.content,
            author: user,
            task: task
        });

        this.eventEmitter.emit('comment.added', { comment, task })
        return comment;
    }
}
