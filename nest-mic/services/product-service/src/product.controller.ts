import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ProductService } from './product.service';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @GrpcMethod('ProductService', 'CreateProduct')
  createProduct(data: any) {
    try {
      const product = this.productService.createProduct(data);
      return {
        success: true,
        message: 'Product created successfully',
        data: product,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create product',
        data: null,
      };
    }
  }

  @GrpcMethod('ProductService', 'GetProduct')
  getProduct(data: { id: number }) {
    try {
      const product = this.productService.getProduct(data.id);
      if (!product) {
        return {
          success: false,
          message: 'Product not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Product retrieved successfully',
        data: product,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve product',
        data: null,
      };
    }
  }

  @GrpcMethod('ProductService', 'UpdateProduct')
  updateProduct(data: any) {
    try {
      const { id, ...updateData } = data;
      const product = this.productService.updateProduct(id, updateData);
      if (!product) {
        return {
          success: false,
          message: 'Product not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Product updated successfully',
        data: product,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update product',
        data: null,
      };
    }
  }

  @GrpcMethod('ProductService', 'DeleteProduct')
  deleteProduct(data: { id: number }) {
    try {
      const deleted = this.productService.deleteProduct(data.id);
      return {
        success: deleted,
        message: deleted ? 'Product deleted successfully' : 'Product not found',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete product',
      };
    }
  }

  @GrpcMethod('ProductService', 'ListProducts')
  listProducts(data: { page: number; limit: number; category?: string }) {
    try {
      const { products, total } = this.productService.listProducts(
        data.page, 
        data.limit, 
        data.category
      );
      return {
        success: true,
        message: 'Products retrieved successfully',
        data: products,
        total,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to retrieve products',
        data: [],
        total: 0,
      };
    }
  }

  @GrpcMethod('ProductService', 'UpdateStock')
  updateStock(data: { product_id: number; quantity: number }) {
    try {
      const product = this.productService.updateStock(data.product_id, data.quantity);
      if (!product) {
        return {
          success: false,
          message: 'Product not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'Stock updated successfully',
        data: product,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update stock',
        data: null,
      };
    }
  }
}
