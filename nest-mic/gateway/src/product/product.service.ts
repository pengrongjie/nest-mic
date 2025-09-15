import { Injectable, OnModuleInit, Inject } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface IProductService {
  createProduct(data: any): Observable<any>;
  getProduct(data: { id: number }): Observable<any>;
  updateProduct(data: any): Observable<any>;
  deleteProduct(data: { id: number }): Observable<any>;
  listProducts(data: { page: number; limit: number; category?: string }): Observable<any>;
  updateStock(data: { product_id: number; quantity: number }): Observable<any>;
}

@Injectable()
export class ProductService implements OnModuleInit {
  private productService: IProductService;

  constructor(@Inject('PRODUCT_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.productService = this.client.getService<IProductService>('ProductService');
  }

  createProduct(data: any) {
    return this.productService.createProduct(data);
  }

  getProduct(id: number) {
    return this.productService.getProduct({ id });
  }

  updateProduct(data: any) {
    return this.productService.updateProduct(data);
  }

  deleteProduct(id: number) {
    return this.productService.deleteProduct({ id });
  }

  listProducts(page: number, limit: number, category?: string) {
    return this.productService.listProducts({ page, limit, category });
  }

  updateStock(productId: number, quantity: number) {
    return this.productService.updateStock({ product_id: productId, quantity });
  }
}
