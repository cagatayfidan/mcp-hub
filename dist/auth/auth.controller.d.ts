import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private readonly auth;
    private readonly users;
    constructor(auth: AuthService, users: UsersService);
    register(dto: RegisterDto): Promise<{
        id: string;
        email: string;
        displayName: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(req: Express.Request & {
        user: {
            id: string;
            email: string;
        };
    }): {
        accessToken: string;
    };
}
