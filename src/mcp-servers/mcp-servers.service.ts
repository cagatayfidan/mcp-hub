import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { MemberRole, ServerTier } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OrganizationsService } from '../organizations/organizations.service';

@Injectable()
export class McpServersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly orgs: OrganizationsService,
  ) {}

  async create(
    userId: string,
    orgId: string,
    data: { name: string; url: string; description?: string; tier?: ServerTier },
  ) {
    const tier = data.tier ?? ServerTier.TRUSTED;
    if (tier === ServerTier.TRUSTED) {
      await this.orgs.requireRole(orgId, userId, [MemberRole.OWNER, MemberRole.ADMIN]);
    }
    return this.prisma.mcpServer.create({
      data: {
        ...data,
        tier,
        organizationId: orgId,
        ownerId: tier === ServerTier.BYO ? userId : null,
      },
    });
  }

  async findAllInOrg(userId: string, orgId: string) {
    await this.orgs.requireRole(orgId, userId, [
      MemberRole.OWNER,
      MemberRole.ADMIN,
      MemberRole.MEMBER,
      MemberRole.VIEWER,
    ]);
    return this.prisma.mcpServer.findMany({ where: { organizationId: orgId } });
  }

  async findOne(id: string, userId: string) {
    const server = await this.prisma.mcpServer.findUnique({
      where: { id },
      include: { organization: { include: { members: { where: { userId } } } } },
    });
    if (!server || server.organization.members.length === 0) throw new NotFoundException();
    return server;
  }

  async remove(id: string, userId: string) {
    const server = await this.findOne(id, userId);
    const member = server.organization.members[0];
    const canDelete =
      member.role === MemberRole.OWNER ||
      member.role === MemberRole.ADMIN ||
      server.ownerId === userId;
    if (!canDelete) throw new ForbiddenException();
    await this.prisma.mcpServer.delete({ where: { id } });
  }
}
