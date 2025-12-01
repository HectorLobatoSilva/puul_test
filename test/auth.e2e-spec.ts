import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { ConfigModule } from '@nestjs/config';
import { mockRequestLogin } from './../src/data/mock-request-data';
import { AuthModule } from './../src/auth/auth.module';

describe('AuthController (e2e)', () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [
                AuthModule,
                ConfigModule.forRoot({
                    isGlobal: true,
                    load: [() => ({
                        ADMIN_USERNAME: 'admin',
                        ADMIN_PASSWORD: 'admin',
                        JWT_SECRET: 'test-secret'
                    })]
                })
            ],
        })
            .compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('/auth/login (POST) - success', () => {
        return request(app.getHttpServer())
            .post('/auth/login')
            .send(mockRequestLogin)
            .expect(201)
            .expect((res) => {
                expect(res.body).toHaveProperty('access_token');
            });
    });

    it('/auth/login (POST) - failure', () => {
        return request(app.getHttpServer())
            .post('/auth/login')
            .send({ username: 'wrong', password: 'wrong' })
            .expect(401);
    });
});
