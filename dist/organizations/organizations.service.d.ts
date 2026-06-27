import { MemberRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
export declare class OrganizationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, data: {
        name: string;
        slug: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
    }>;
    findAllForUser(userId: string): Promise<({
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
    findOne(id: string, userId: string): Promise<{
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
    requireRole(orgId: string, userId: string, roles: MemberRole[]): Promise<{
        role: import("@prisma/client").$Enums.MemberRole;
        id: string;
        createdAt: Date;
        userId: string;
        organizationId: string;
    }>;
}
