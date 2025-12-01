import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AnalyticsModule } from './../src/analytics/analytics.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './../src/tasks/entities/task.entity';
import { User } from './../src/users/entities/user.entity';
import { JwtAuthGuard } from './../src/auth/jwt-auth.guard';
import { mockTaskRepositoryForAnalytics, mockUserRepositoryForAnalytics } from './../src/data/mock-repositories';
import { mockResponseAnalytics } from './../src/data/mock-response-data';

describe('AnalyticsController (e2e)', () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AnalyticsModule],
        })
            .overrideProvider(getRepositoryToken(Task))
            .useValue(mockTaskRepositoryForAnalytics)
            .overrideProvider(getRepositoryToken(User))
            .useValue(mockUserRepositoryForAnalytics)
            .overrideGuard(JwtAuthGuard)
            .useValue({
                canActivate: () => true,
            })
            .compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('/analytics (GET)', () => {
        return request(app.getHttpServer())
            .get('/analytics')
            .expect(200)
            .expect(mockResponseAnalytics);
    });
});
