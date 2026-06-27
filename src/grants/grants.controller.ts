import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GrantTargetType, Prisma } from '@prisma/client';
import { GrantsService } from './grants.service';

@UseGuards(AuthGuard('jwt'))
@Controller('projects/:projectId/grants')
export class GrantsController {
  constructor(private readonly grants: GrantsService) {}

  @Post()
  create(
    @Param('projectId') projectId: string,
    @Request() req: { user: { userId: string } },
    @Body()
    body: {
      userId: string;
      serverId: string;
      targetType: GrantTargetType;
      targetRef?: string;
      constraints?: Prisma.InputJsonObject;
      expiresAt?: string;
      roleId?: string;
    },
  ) {
    return this.grants.create(req.user.userId, projectId, {
      ...body,
      expiresAt: body.expiresAt ? new Date(body.expiresAt) : undefined,
    });
  }

  @Get('me')
  myPermissions(
    @Param('projectId') projectId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.grants.resolveEffectivePermissions(req.user.userId, projectId);
  }

  @Get(':userId/resolve')
  resolve(
    @Param('projectId') projectId: string,
    @Param('userId') userId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.grants.resolveEffectivePermissions(userId, projectId);
  }

  @Delete(':grantId')
  revoke(
    @Param('projectId') projectId: string,
    @Param('grantId') grantId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.grants.revoke(grantId, req.user.userId, projectId);
  }
}
