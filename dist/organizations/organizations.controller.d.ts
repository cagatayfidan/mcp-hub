import { OrganizationsService } from './organizations.service';
export declare class OrganizationsController {
    private readonly orgs;
    constructor(orgs: OrganizationsService);
    create(req: {
        user: {
            userId: string;
        };
    }, body: {
        name: string;
        slug: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
    }>;
    findAll(req: {
        user: {
            userId: string;
        };
    }): Promise<({
        _count: {
            members: number;
            projects: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
    })[]>;
    findOne(id: string, req: {
        user: {
            userId: string;
        };
    }): Promise<{
        members: ({
            user: {
                id: string;
                email: string;
                displayName: string;
            };
        } & {
            role: import("@prisma/client").$Enums.MemberRole;
            id: string;
            createdAt: Date;
            userId: string;
            organizationId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
    }>;
}
