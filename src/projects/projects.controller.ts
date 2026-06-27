import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProjectsService } from './projects.service';

@UseGuards(AuthGuard('jwt'))
@Controller('organizations/:orgId/projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Post()
  create(
    @Param('orgId') orgId: string,
    @Request() req: { user: { userId: string } },
    @Body() body: { name: string; slug: string; description?: string },
  ) {
    return this.projects.create(req.user.userId, orgId, body);
  }

  @Get()
  findAll(
    @Param('orgId') orgId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.projects.findAllInOrg(req.user.userId, orgId);
  }

  @Get(':projectId')
  findOne(
    @Param('projectId') projectId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.projects.findOne(projectId, req.user.userId);
  }

  @Post(':projectId/servers/:serverId')
  addServer(
    @Param('projectId') projectId: string,
    @Param('serverId') serverId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.projects.addServer(projectId, serverId, req.user.userId);
  }

  @Delete(':projectId/servers/:serverId')
  removeServer(
    @Param('projectId') projectId: string,
    @Param('serverId') serverId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.projects.removeServer(projectId, serverId, req.user.userId);
  }
}
