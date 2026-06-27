import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private readonly users;
    private readonly jwt;
    constructor(users: UsersService, jwt: JwtService);
    validateUser(email: string, password: string): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        displayName: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(user: {
        id: string;
        email: string;
    }): {
        accessToken: string;
    };
}
