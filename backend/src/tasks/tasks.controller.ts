import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

type JwtUser = {
  sub: string;
  username: string;
  email: string;
};

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@CurrentUser() user: JwtUser, @Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(user.sub, createTaskDto);
  }

  
  @Get()
  findAll(@CurrentUser() user: JwtUser) {
    return this.tasksService.findAll(user.sub);
  }

  @Get(':id')
  findOne(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.tasksService.findOne(id, user.sub);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: JwtUser,
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, user.sub, updateTaskDto);
  }

  @Patch(':id/complete')
  complete(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.tasksService.complete(id, user.sub);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.tasksService.remove(id, user.sub);
  }
}