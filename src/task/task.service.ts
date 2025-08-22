import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from 'src/project/entity/project.entity';
import { User } from 'src/users/entity/user.entity';
import { Repository } from 'typeorm';
import { Task } from './entity/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class TaskService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        @InjectRepository(Project) private readonly projectRepo: Repository<Project>,
        @InjectRepository(Task) private readonly taskRepo: Repository<Task>,
        private readonly eventEmitter: EventEmitter2) { }

    async createTask(dto: CreateTaskDto): Promise<Task> {
        try {
            const assignee = await this.userRepo.findOneBy({ id: dto.assigneeId });
            const project = await this.projectRepo.findOneBy({ id: dto.projectId });

            if (!assignee) throw new Error('Assignee not found');
            if (!project) throw new Error('Project not found');

            const task = this.taskRepo.create({
                title: dto.title,
                assignee: assignee,
                project: project
            });

            const taskSave = await this.taskRepo.save(task)
            this.eventEmitter.emit('task.assigned', ({ task: taskSave, assignee }))
            return taskSave
        } catch (error) {
            throw error
        }
    }

    async completeTask(taskId: number): Promise<Task> {
        const task = await this.taskRepo.findOne({
            where: { id: taskId },
            relations: ['assignee', 'project']
        });

        if (!task) {
            throw new Error(`Task with id ${taskId} not found`);
        }

        task.completed = true;
        await this.taskRepo.save(task);
        this.eventEmitter.emit('task.completed', { task })
        return task;
    }


}
