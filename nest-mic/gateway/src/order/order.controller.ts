import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { OrderService } from './order.service';
import { firstValueFrom } from 'rxjs';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async createOrder(@Body() createOrderDto: any) {
    return await firstValueFrom(this.orderService.createOrder(createOrderDto));
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    return await firstValueFrom(this.orderService.getOrder(+id));
  }

  @Put(':id/status')
  async updateOrderStatus(@Param('id') id: string, @Body() updateStatusDto: { status: string }) {
    return await firstValueFrom(this.orderService.updateOrderStatus(+id, updateStatusDto.status));
  }

  @Get()
  async listOrders(
    @Query('page') page: string = '1', 
    @Query('limit') limit: string = '10',
    @Query('status') status?: string
  ) {
    return await firstValueFrom(this.orderService.listOrders(+page, +limit, status));
  }

  @Get('user/:userId')
  async getUserOrders(
    @Param('userId') userId: string,
    @Query('page') page: string = '1', 
    @Query('limit') limit: string = '10'
  ) {
    return await firstValueFrom(this.orderService.getUserOrders(+userId, +page, +limit));
  }
}
