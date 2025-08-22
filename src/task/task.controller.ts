import { Body, Controller, Post, Put, Query } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('task')
export class TaskController {

    constructor(private readonly taskService: TaskService) { }

    @Post('createTask')
    create(@Body() createTaskDto: CreateTaskDto) {
        return this.taskService.createTask(createTaskDto)
    }

    @Put('completeTask')
    updateTask(@Query('id') id: string) {
        return this.taskService.completeTask(+id)
    }
}
