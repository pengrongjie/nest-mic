import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ProductService } from './product.service';
import { firstValueFrom } from 'rxjs';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async createProduct(@Body() createProductDto: any) {
    return await firstValueFrom(this.productService.createProduct(createProductDto));
  }

  @Get(':id')
  async getProduct(@Param('id') id: string) {
    return await firstValueFrom(this.productService.getProduct(+id));
  }

  @Put(':id')
  async updateProduct(@Param('id') id: string, @Body() updateProductDto: any) {
    return await firstValueFrom(this.productService.updateProduct({ id: +id, ...updateProductDto }));
  }

  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    return await firstValueFrom(this.productService.deleteProduct(+id));
  }

  @Get()
  async listProducts(
    @Query('page') page: string = '1', 
    @Query('limit') limit: string = '10',
    @Query('category') category?: string
  ) {
    return await firstValueFrom(this.productService.listProducts(+page, +limit, category));
  }

  @Put(':id/stock')
  async updateStock(@Param('id') id: string, @Body() updateStockDto: { quantity: number }) {
    return await firstValueFrom(this.productService.updateStock(+id, updateStockDto.quantity));
  }
}
