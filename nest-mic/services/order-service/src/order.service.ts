import { Injectable } from '@nestjs/common';

export interface OrderItem {
  product_id: number;
  product_name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: number;
  user_id: number;
  items: OrderItem[];
  total_amount: number;
  status: string;
  shipping_address: string;
  created_at: string;
  updated_at: string;
}

@Injectable()
export class OrderService {
  private orders: Order[] = [];
  private nextId = 1;

  createOrder(orderData: any): Order {
    const totalAmount = orderData.items.reduce((sum: number, item: OrderItem) => sum + item.total, 0);
    
    const order: Order = {
      id: this.nextId++,
      user_id: orderData.user_id,
      items: orderData.items,
      total_amount: totalAmount,
      status: 'pending',
      shipping_address: orderData.shipping_address,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.orders.push(order);
    return order;
  }

  getOrder(id: number): Order | null {
    return this.orders.find(order => order.id === id) || null;
  }

  updateOrderStatus(id: number, status: string): Order | null {
    const orderIndex = this.orders.findIndex(order => order.id === id);
    if (orderIndex === -1) return null;

    this.orders[orderIndex].status = status;
    this.orders[orderIndex].updated_at = new Date().toISOString();
    
    return this.orders[orderIndex];
  }

  listOrders(page: number = 1, limit: number = 10, status?: string): { orders: Order[]; total: number } {
    let filteredOrders = this.orders;
    
    if (status) {
      filteredOrders = this.orders.filter(order => 
        order.status.toLowerCase() === status.toLowerCase()
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedOrders = filteredOrders.slice(startIndex, endIndex);
    
    return {
      orders: paginatedOrders,
      total: filteredOrders.length,
    };
  }

  getUserOrders(userId: number, page: number = 1, limit: number = 10): { orders: Order[]; total: number } {
    const userOrders = this.orders.filter(order => order.user_id === userId);
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedOrders = userOrders.slice(startIndex, endIndex);
    
    return {
      orders: paginatedOrders,
      total: userOrders.length,
    };
  }
}
