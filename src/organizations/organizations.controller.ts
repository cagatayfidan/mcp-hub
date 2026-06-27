import { Controller, Get, Post, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OrganizationsService } from './organizations.service';

@UseGuards(AuthGuard('jwt'))
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly orgs: OrganizationsService) {}

  @Post()
  create(
    @Request() req: { user: { userId: string } },
    @Body() body: { name: string; slug: string },
  ) {
    return this.orgs.create(req.user.userId, body);
  }

  @Get()
  findAll(@Request() req: { user: { userId: string } }) {
    return this.orgs.findAllForUser(req.user.userId);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.orgs.findOne(id, req.user.userId);
  }
}
