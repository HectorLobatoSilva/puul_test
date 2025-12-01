import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { TasksModule } from './../src/tasks/tasks.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './../src/tasks/entities/task.entity';
import { User } from './../src/users/entities/user.entity';
import { mockTasksRepositoryForTasks, mockUserRepositoryForTasks } from './../src/data/mock-repositories';
import { mockRequestTaskWithAssignedUsers } from './../src/data/mock-request-data';
import { JwtAuthGuard } from './../src/auth/jwt-auth.guard';

describe('TasksController (e2e)', () => {
    let app: INestApplication;
    const mockQueryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([]),
    };

    beforeEach(async () => {
        jest.clearAllMocks();
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [TasksModule],
        })
            .overrideProvider(getRepositoryToken(Task))
            .useValue({
                ...mockTasksRepositoryForTasks,
                createQueryBuilder: jest.fn(() => mockQueryBuilder),
            })
            .overrideProvider(getRepositoryToken(User))
            .useValue(mockUserRepositoryForTasks)
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: () => true })
            .compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new ValidationPipe());
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    describe("Create task", () => {
        it('/tasks (POST)', () => {
            return request(app.getHttpServer())
                .post('/tasks')
                .send(mockRequestTaskWithAssignedUsers)
                .expect(201);
        });

        it('/tasks (POST) - invalid data', () => {
            return request(app.getHttpServer())
                .post('/tasks')
                .send({})
                .expect(400);
        });

    })
    describe("Find all tasks and filters", () => {
        it('/tasks (GET)', () => {
            return request(app.getHttpServer())
                .get('/tasks')
                .expect(200)
                .expect((res) => {
                    expect(Array.isArray(res.body)).toBe(true);
                });
        });

        it('/tasks (GET) - filter by order', async () => {
            await request(app.getHttpServer())
                .get('/tasks?order=ASC')
                .expect(200);
            expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('task.due_date', 'ASC');
        });

        it('/tasks (GET) - filter by due_date', async () => {
            await request(app.getHttpServer())
                .get('/tasks?due_date=2025-01-01')
                .expect(200);
            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('task.due_date::text LIKE :dueDate', { dueDate: '2025-01-01%' });
        });

        it('/tasks (GET) - filter by title', async () => {
            await request(app.getHttpServer())
                .get('/tasks?title=Test')
                .expect(200);
            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('task.title ILIKE :title', { title: '%Test%' });
        });

        it('/tasks (GET) - filter by assigned_user_id', async () => {
            const userId = '0fad20c7-345e-4a7f-bd1e-3a1d429c049b';
            await request(app.getHttpServer())
                .get(`/tasks?assigned_user_id=${userId}`)
                .expect(200);
            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.id = :userId', { userId });
        });

        it('/tasks (GET) - filter by assigned_user_id fails with invalid uuid', async () => {
            const userId = 'some-uuid';
            await request(app.getHttpServer())
                .get(`/tasks?assigned_user_id=${userId}`)
                .expect(400);
        });

        it('/tasks (GET) - filter by assigned_user_name', async () => {
            await request(app.getHttpServer())
                .get('/tasks?assigned_user_name=John')
                .expect(200);
            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.name ILIKE :userName', { userName: '%John%' });
        });

        it('/tasks (GET) - filter by assigned_user_email', async () => {
            await request(app.getHttpServer())
                .get('/tasks?assigned_user_email=test@example.com')
                .expect(200);
            expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith('user.email ILIKE :userEmail', { userEmail: '%test@example.com%' });
        });
    })
    describe("Update task", () => {
        it('/tasks/:id (PATCH)', () => {
            return request(app.getHttpServer())
                .patch('/tasks/0fad20c7-345e-4a7f-bd1e-3a1d429c049b')
                .send({ title: 'Updated' })
                .expect(200);
        });

        it('/tasks/:id (PATCH) - not found', () => {
            return request(app.getHttpServer())
                .patch('/tasks/0fad20c7-345e-4a7f-bd1e-3a1d429c0sss')
                .send({ title: 'Updated' })
                .expect(404);
        });
        it('/tasks/:id (PATCH) - invalid data', () => {
            return request(app.getHttpServer())
                .patch('/tasks/0fad20c7-345e-4a7f-bd1e-3a1d429c049b')
                .send({})
                .expect(400);
        });
    })
    describe("Delete task", () => {
        it('/tasks/:id (DELETE)', () => {
            return request(app.getHttpServer())
                .delete('/tasks/uuid')
                .expect(200);
        });

        it('/tasks/:id (DELETE) - not found', () => {
            return request(app.getHttpServer())
                .delete('/tasks/uuid')
                .expect(404);
        });
    })
});
