import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { MemberRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: { name: string; slug: string }) {
    return this.prisma.$transaction(async (tx) => {
      const org = await tx.organization.create({ data });
      await tx.organizationMember.create({
        data: { organizationId: org.id, userId, role: MemberRole.OWNER },
      });
      return org;
    });
  }

  async findAllForUser(userId: string) {
    return this.prisma.organization.findMany({
      where: { members: { some: { userId } } },
      include: { _count: { select: { members: true, projects: true } } },
    });
  }

  async findOne(id: string, userId: string) {
    const org = await this.prisma.organization.findFirst({
      where: { id, members: { some: { userId } } },
      include: { members: { include: { user: { select: { id: true, email: true, displayName: true } } } } },
    });
    if (!org) throw new NotFoundException();
    return org;
  }

  async requireRole(orgId: string, userId: string, roles: MemberRole[]) {
    const member = await this.prisma.organizationMember.findUnique({
      where: { organizationId_userId: { organizationId: orgId, userId } },
    });
    if (!member || !roles.includes(member.role)) throw new ForbiddenException();
    return member;
  }
}
