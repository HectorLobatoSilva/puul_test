import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskState } from '../tasks/entities/task.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AnalyticsService {
    constructor(
        @InjectRepository(Task)
        private tasksRepository: Repository<Task>,
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async getStats() {
        // Task stats: count and sum by state
        const taskStats = await this.tasksRepository.createQueryBuilder('task')
            .select('task.state', 'state')
            .addSelect('COUNT(task.id)', 'count')
            .addSelect('SUM(task.cost)', 'cost_sum')
            .groupBy('task.state')
            .getRawMany();

        const activeStats = taskStats.find(s => s.state === TaskState.ACTIVA) || { count: 0, cost_sum: 0 };
        const completedStats = taskStats.find(s => s.state === TaskState.TERMINADA) || { count: 0, cost_sum: 0 };

        // User stats query builder
        const userStatsQuery = this.usersRepository.createQueryBuilder('user')
            .leftJoin('user.tasks', 'task', 'task.state = :state', { state: TaskState.TERMINADA })
            .select('user.id', 'id')
            .addSelect('user.name', 'name')
            .addSelect('user.email', 'email')
            .addSelect('COUNT(task.id)', 'completed_count')
            .addSelect('SUM(task.cost)', 'total_generated')
            .groupBy('user.id')
            .addGroupBy('user.name')
            .addGroupBy('user.email');

        const mostActiveUser = await userStatsQuery
            .orderBy('COUNT(task.id)', 'DESC')
            .limit(1)
            .getRawOne();

        const leastActiveUser = await userStatsQuery
            .orderBy('COUNT(task.id)', 'ASC')
            .limit(1)
            .getRawOne();

        return {
            active_tasks_count: Number(activeStats.count),
            active_tasks_cost_sum: Number(activeStats.cost_sum || 0),
            completed_tasks_count: Number(completedStats.count),
            completed_tasks_cost_sum: Number(completedStats.cost_sum || 0),
            most_active_user: mostActiveUser ? {
                ...mostActiveUser,
                completed_count: Number(mostActiveUser.completed_count),
                total_generated: Number(mostActiveUser.total_generated || 0)
            } : null,
            least_active_user: leastActiveUser ? {
                ...leastActiveUser,
                completed_count: Number(leastActiveUser.completed_count),
                total_generated: Number(leastActiveUser.total_generated || 0)
            } : null,
        };
    }
}
