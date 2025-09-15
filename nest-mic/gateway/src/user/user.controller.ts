import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { firstValueFrom } from 'rxjs';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() createUserDto: any) {
    return await firstValueFrom(this.userService.createUser(createUserDto));
  }

  @Get(':id')
  async getUser(@Param('id') id: string) {
    return await firstValueFrom(this.userService.getUser(+id));
  }

  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: any) {
    return await firstValueFrom(this.userService.updateUser({ id: +id, ...updateUserDto }));
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return await firstValueFrom(this.userService.deleteUser(+id));
  }

  @Get()
  async listUsers(@Query('page') page: string = '1', @Query('limit') limit: string = '10') {
    return await firstValueFrom(this.userService.listUsers(+page, +limit));
  }
}
