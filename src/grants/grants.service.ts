import { Injectable, NotFoundException } from '@nestjs/common';
import { GrantTargetType, MemberRole, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectsService } from '../projects/projects.service';

@Injectable()
export class GrantsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly projects: ProjectsService,
  ) {}

  async create(
    actorId: string,
    projectId: string,
    data: {
      userId: string;
      serverId: string;
      targetType: GrantTargetType;
      targetRef?: string;
      constraints?: Prisma.InputJsonObject;
      expiresAt?: Date;
      roleId?: string;
    },
  ) {
    await this.projects.requireMembership(projectId, actorId, [MemberRole.OWNER, MemberRole.ADMIN]);
    return this.prisma.grant.create({ data: { ...data, projectId } });
  }

  async findForPrincipalInProject(principalId: string, projectId: string) {
    const grants = await this.prisma.grant.findMany({
      where: {
        userId: principalId,
        projectId,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
      include: { server: true, role: true },
    });
    return grants;
  }

  // Returns effective server+tool set for (principal, project) — used by MCP gateway
  async resolveEffectivePermissions(principalId: string, projectId: string) {
    const grants = await this.findForPrincipalInProject(principalId, projectId);

    const byServer = new Map<string, { server: (typeof grants)[0]['server']; tools: Set<string> }>();
    for (const grant of grants) {
      if (!byServer.has(grant.serverId)) {
        byServer.set(grant.serverId, { server: grant.server, tools: new Set() });
      }
      const entry = byServer.get(grant.serverId)!;
      if (grant.targetType === GrantTargetType.SERVER) {
        entry.tools.add('*');
      } else if (grant.targetRef) {
        entry.tools.add(grant.targetRef);
      }
    }

    return Array.from(byServer.values()).map(({ server, tools }) => ({
      server,
      allowedTools: tools.has('*') ? ['*'] : Array.from(tools),
    }));
  }

  async revoke(grantId: string, actorId: string, projectId: string) {
    await this.projects.requireMembership(projectId, actorId, [MemberRole.OWNER, MemberRole.ADMIN]);
    const grant = await this.prisma.grant.findUnique({ where: { id: grantId } });
    if (!grant || grant.projectId !== projectId) throw new NotFoundException();
    await this.prisma.grant.delete({ where: { id: grantId } });
  }
}
