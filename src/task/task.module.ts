import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entity/task.entity';
import { User } from 'src/users/entity/user.entity';
import { Project } from 'src/project/entity/project.entity';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [TypeOrmModule.forFeature([Task, User, Project]),
  EventEmitterModule.forRoot(),],
  providers: [TaskService],
  controllers: [TaskController]
})
export class TaskModule { }
