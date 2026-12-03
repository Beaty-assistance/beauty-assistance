import { Body, Controller, Get, Post } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';

@Controller('todos')
export class TodosController {
  constructor(@InjectRepository(Todo) private repo: Repository<Todo>) {}

  @Get()
  findAll() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  @Post()
  create(@Body() body: { title: string }) {
    return this.repo.save(this.repo.create({ title: body.title }));
  }
}