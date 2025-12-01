import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UnauthorizedException } from '@nestjs/common';
import { mockRequestLogin } from './../data/mock-request-data';
import { mockConfigService, mockJwtService } from './../data/mock-services';

describe('AuthService', () => {
    let service: AuthService;
    let jwtService: JwtService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AuthService,
                {
                    provide: ConfigService,
                    useValue: mockConfigService,
                },
                {
                    provide: JwtService,
                    useValue: mockJwtService,
                },
            ],
        }).compile();

        service = module.get<AuthService>(AuthService);
        jwtService = module.get<JwtService>(JwtService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('login', () => {
        it('should return access token for valid credentials', async () => {
            const result = await service.login(mockRequestLogin);
            expect(result).toEqual({ access_token: 'mock-token' });
            expect(jwtService.sign).toHaveBeenCalledWith({ username: mockRequestLogin.username });
        });

        it('should throw UnauthorizedException for invalid credentials', async () => {
            const invalidLogin = { username: 'wrong', password: 'wrong' };
            await expect(service.login(invalidLogin)).rejects.toThrow(UnauthorizedException);
        });
    });
});
