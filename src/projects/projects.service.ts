import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { MemberRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OrganizationsService } from '../organizations/organizations.service';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly orgs: OrganizationsService,
  ) {}

  async create(
    userId: string,
    orgId: string,
    data: { name: string; slug: string; description?: string },
  ) {
    await this.orgs.requireRole(orgId, userId, [MemberRole.OWNER, MemberRole.ADMIN]);
    return this.prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: { ...data, organizationId: orgId },
      });
      await tx.projectMember.create({
        data: { projectId: project.id, userId, role: MemberRole.OWNER },
      });
      return project;
    });
  }

  async findAllInOrg(userId: string, orgId: string) {
    await this.orgs.requireRole(orgId, userId, [
      MemberRole.OWNER,
      MemberRole.ADMIN,
      MemberRole.MEMBER,
      MemberRole.VIEWER,
    ]);
    return this.prisma.project.findMany({
      where: { organizationId: orgId },
      include: { _count: { select: { members: true, serverEntries: true } } },
    });
  }

  async findOne(projectId: string, userId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, members: { some: { userId } } },
      include: {
        serverEntries: { include: { server: true } },
        members: { include: { user: { select: { id: true, email: true, displayName: true } } } },
      },
    });
    if (!project) throw new NotFoundException();
    return project;
  }

  async requireMembership(projectId: string, userId: string, roles?: MemberRole[]) {
    const member = await this.prisma.projectMember.findUnique({
      where: { projectId_userId: { projectId, userId } },
    });
    if (!member) throw new ForbiddenException();
    if (roles && !roles.includes(member.role)) throw new ForbiddenException();
    return member;
  }

  async addServer(projectId: string, serverId: string, userId: string) {
    await this.requireMembership(projectId, userId, [MemberRole.OWNER, MemberRole.ADMIN]);
    return this.prisma.projectServer.create({ data: { projectId, serverId } });
  }

  async removeServer(projectId: string, serverId: string, userId: string) {
    await this.requireMembership(projectId, userId, [MemberRole.OWNER, MemberRole.ADMIN]);
    await this.prisma.projectServer.deleteMany({ where: { projectId, serverId } });
  }
}
