import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { UsersModule } from './../src/users/users.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './../src/users/entities/user.entity';
import { Task } from './../src/tasks/entities/task.entity';
import { mockUserRepositoryForUsers, mockTasksRepositoryForUsers } from './../src/data/mock-repositories';
import { mockRequestMemberUser } from './../src/data/mock-request-data';
import { JwtAuthGuard } from './../src/auth/jwt-auth.guard';

describe('UsersController (e2e)', () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [UsersModule],
        })
            .overrideProvider(getRepositoryToken(User))
            .useValue(mockUserRepositoryForUsers)
            .overrideProvider(getRepositoryToken(Task))
            .useValue(mockTasksRepositoryForUsers)
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: () => true })
            .compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('/users (POST)', () => {
        return request(app.getHttpServer())
            .post('/users')
            .send(mockRequestMemberUser)
            .expect(201);
    });

    it('/users (GET)', () => {
        return request(app.getHttpServer())
            .get('/users')
            .expect(200)
            .expect((res) => {
                expect(Array.isArray(res.body)).toBe(true);
            });
    });
});
