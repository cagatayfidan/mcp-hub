import { UsersService } from './users.service';
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
    me(req: {
        user: {
            userId: string;
        };
    }): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        email: string;
        displayName: string;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
}
