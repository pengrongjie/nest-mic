import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Controller()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @GrpcMethod('OrderService', 'CreateOrder')
  createOrder(data: any) {
    try {
      const order = this.orderService.createOrder(data);
      return {
        success: true,
        message: 'Order created successfully',
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create order',
        data: null,
      };
    }
  }

  @GrpcMethod('OrderService', 'GetOrder')
  getOrder(data: { id: number }) {
    try {
      const order = this.orderService.getOrder(data.id);
      if (!order) {
        return {
          success: false,
          message: 'Order not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Order retrieved successfully',
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve order',
        data: null,
      };
    }
  }

  @GrpcMethod('OrderService', 'UpdateOrderStatus')
  updateOrderStatus(data: { id: number; status: string }) {
    try {
      const order = this.orderService.updateOrderStatus(data.id, data.status);
      if (!order) {
        return {
          success: false,
          message: 'Order not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Order status updated successfully',
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update order status',
        data: null,
      };
    }
  }

  @GrpcMethod('OrderService', 'ListOrders')
  listOrders(data: { page: number; limit: number; status?: string }) {
    try {
      const { orders, total } = this.orderService.listOrders(
        data.page, 
        data.limit, 
        data.status
      );
      return {
        success: true,
        message: 'Orders retrieved successfully',
        data: orders,
        total,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve orders',
        data: [],
        total: 0,
      };
    }
  }

  @GrpcMethod('OrderService', 'GetUserOrders')
  getUserOrders(data: { user_id: number; page: number; limit: number }) {
    try {
      const { orders, total } = this.orderService.getUserOrders(
        data.user_id, 
        data.page, 
        data.limit
      );
      return {
        success: true,
        message: 'User orders retrieved successfully',
        data: orders,
        total,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve user orders',
        data: [],
        total: 0,
      };
    }
  }
}
