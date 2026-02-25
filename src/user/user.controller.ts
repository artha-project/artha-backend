import { Controller, Get, UseGuards, Req, Put, Body } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update.profile.dto';

@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private userService: UserService) {}

  @Get('profile')
  getProfile(@Req() req: any) {
    return this.userService.getProfile(req.user.userId);
  }

  @Get('subscriptions')
  getMySubscriptions(@Req() req: any) {
    return this.userService.getMySubscriptions(req.user.userId);
  }

  @Get('tests')
  getMyTests(@Req() req: any) {
    return this.userService.getMyTests(req.user.userId);
  }

  @Put('profile')
updateProfile(
  @Req() req: any,
  @Body() dto: UpdateProfileDto,
) {
  return this.userService.updateProfile(req.user.userId, dto);
}
}