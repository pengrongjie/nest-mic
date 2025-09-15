import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

@Injectable()
export class ProductService {
  private products: Product[] = [];
  private nextId = 1;

  createProduct(productData: any): Product {
    const product: Product = {
      id: this.nextId++,
      name: productData.name,
      description: productData.description,
      price: productData.price,
      stock: productData.stock,
      category: productData.category,
      image_url: productData.image_url,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.products.push(product);
    return product;
  }

  getProduct(id: number): Product | null {
    return this.products.find(product => product.id === id) || null;
  }

  updateProduct(id: number, productData: any): Product | null {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex === -1) return null;

    this.products[productIndex] = {
      ...this.products[productIndex],
      ...productData,
      id,
      updated_at: new Date().toISOString(),
    };
    return this.products[productIndex];
  }

  deleteProduct(id: number): boolean {
    const productIndex = this.products.findIndex(product => product.id === id);
    if (productIndex === -1) return false;

    this.products.splice(productIndex, 1);
    return true;
  }

  listProducts(page: number = 1, limit: number = 10, category?: string): { products: Product[]; total: number } {
    let filteredProducts = this.products;
    
    if (category) {
      filteredProducts = this.products.filter(product => 
        product.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    return {
      products: paginatedProducts,
      total: filteredProducts.length,
    };
  }

  updateStock(productId: number, quantity: number): Product | null {
    const productIndex = this.products.findIndex(product => product.id === productId);
    if (productIndex === -1) return null;

    this.products[productIndex].stock += quantity;
    this.products[productIndex].updated_at = new Date().toISOString();
    
    return this.products[productIndex];
  }
}
