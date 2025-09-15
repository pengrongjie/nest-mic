import { Injectable, OnModuleInit, Inject } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface IOrderService {
  createOrder(data: any): Observable<any>;
  getOrder(data: { id: number }): Observable<any>;
  updateOrderStatus(data: { id: number; status: string }): Observable<any>;
  listOrders(data: { page: number; limit: number; status?: string }): Observable<any>;
  getUserOrders(data: { user_id: number; page: number; limit: number }): Observable<any>;
}

@Injectable()
export class OrderService implements OnModuleInit {
  private orderService: IOrderService;

  constructor(@Inject('ORDER_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.orderService = this.client.getService<IOrderService>('OrderService');
  }

  createOrder(data: any) {
    return this.orderService.createOrder(data);
  }

  getOrder(id: number) {
    return this.orderService.getOrder({ id });
  }

  updateOrderStatus(id: number, status: string) {
    return this.orderService.updateOrderStatus({ id, status });
  }

  listOrders(page: number, limit: number, status?: string) {
    return this.orderService.listOrders({ page, limit, status });
  }

  getUserOrders(userId: number, page: number, limit: number) {
    return this.orderService.getUserOrders({ user_id: userId, page, limit });
  }
}
