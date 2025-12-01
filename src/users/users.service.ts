import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import { TaskState } from '../tasks/entities/task.entity';
import { CreateUserDto, FilterUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) { }

    async create(createUserDto: CreateUserDto) {
        const { email } = createUserDto;
        const existingUser = await this.usersRepository.findOne({ where: { email } });

        if (existingUser) {
            throw new BadRequestException('User with this email already exists');
        }
        try {
            const user = this.usersRepository.create(createUserDto);
            return this.usersRepository.save(user);
        } catch (error) {
            throw new BadRequestException("Failed to create user due to an unexpected error.");
        }
    }

    async findAll(filters: FilterUserDto) {
        const query = this.usersRepository.createQueryBuilder('user')
            .leftJoinAndSelect('user.tasks', 'task', 'task.state = :state', { state: TaskState.TERMINADA });

        if (filters.name) {
            query.andWhere('user.name ILIKE :name', { name: `%${filters.name}%` });
        }
        if (filters.email) {
            query.andWhere('user.email ILIKE :email', { email: `%${filters.email}%` });
        }
        if (filters.role) {
            query.andWhere('user.role = :role', { role: filters.role });
        }

        const users = await query.getMany();

        return users.map(user => {
            const completedTasks = user.tasks;
            const completedTasksCount = completedTasks.length;
            const completedTasksCostSum = completedTasks.reduce((sum, task) => sum + (task.cost || 0), 0);
            const { tasks, ...userInfo } = user;
            return {
                ...userInfo,
                completed_tasks_count: completedTasksCount,
                completed_tasks_cost_sum: completedTasksCostSum,
            };
        });
    }
}
