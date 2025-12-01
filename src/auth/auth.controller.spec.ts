import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { mockRequestLogin } from './../data/mock-request-data';
import { mockAuthService } from './../data/mock-services';

describe('AuthController', () => {
    let controller: AuthController;
    let service: AuthService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AuthController],
            providers: [
                {
                    provide: AuthService,
                    useValue: mockAuthService,
                },
            ],
        }).compile();

        controller = module.get<AuthController>(AuthController);
        service = module.get<AuthService>(AuthService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('login', () => {
        it('should return access token', async () => {
            const result = await controller.login(mockRequestLogin);
            expect(result).toEqual({ access_token: 'mock-token' });
            expect(service.login).toHaveBeenCalledWith(mockRequestLogin);
        });
    });
});
