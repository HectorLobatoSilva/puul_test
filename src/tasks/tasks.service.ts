import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Task } from './entities/task.entity';
import { User } from '../users/entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { FilterTaskDto } from './dto/filter-task.dto';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private tasksRepository: Repository<Task>,
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async create(createTaskDto: CreateTaskDto) {
        const { assigned_users, ...taskData } = createTaskDto;
        const task = this.tasksRepository.create(taskData) as Task;

        if (assigned_users && assigned_users.length > 0) {
            const users = await this.usersRepository.findBy({
                id: In(assigned_users),
            });
            task.users = users;
        }

        return this.tasksRepository.save(task);
    }

    async findAll(filters: FilterTaskDto) {
        const query = this.tasksRepository.createQueryBuilder('task')
            .leftJoinAndSelect('task.users', 'user');

        if (filters.order) {
            query.orderBy('task.due_date', filters.order.toUpperCase() as 'ASC' | 'DESC');
        }
        if (filters.due_date) {
            query.andWhere('task.due_date::text LIKE :dueDate', { dueDate: `${filters.due_date}%` });
        }
        if (filters.title) {
            query.andWhere('task.title ILIKE :title', { title: `%${filters.title}%` });
        }
        if (filters.assigned_user_id) {
            query.andWhere('user.id = :userId', { userId: filters.assigned_user_id });
        }
        if (filters.assigned_user_name) {
            query.andWhere('user.name ILIKE :userName', { userName: `%${filters.assigned_user_name}%` });
        }
        if (filters.assigned_user_email) {
            query.andWhere('user.email ILIKE :userEmail', { userEmail: `%${filters.assigned_user_email}%` });
        }

        return query.getMany();
    }

    async update(id: string, updateTaskDto: UpdateTaskDto) {
        if (Object.keys(updateTaskDto).length === 0) {
            throw new BadRequestException('No data provided');
        }
        const task = await this.tasksRepository.findOne({
            where: { id },
            relations: ['users'],
        });

        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }

        const { users, ...taskData } = updateTaskDto;

        if (users) {
            const newUsers = await this.usersRepository.findBy({
                id: In(users),
            });
            task.users = newUsers;
        }

        Object.assign(task, taskData);
        return this.tasksRepository.save(task);
    }

    async remove(id: string) {
        try {
            const result = await this.tasksRepository.delete(id);
            if (result.affected === 0) {
                throw new NotFoundException(`Task with ID ${id} not found`);
            }
            return { deleted: true };
        } catch (error) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }
    }
}
