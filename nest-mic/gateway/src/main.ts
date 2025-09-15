import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors();
  
  // Set global prefix
  app.setGlobalPrefix('api');
  
  await app.listen(3000);
  console.log('API Gateway is running on port 3000');
  console.log('API endpoints available at:');
  console.log('- Users: http://localhost:3000/api/users');
  console.log('- Products: http://localhost:3000/api/products');
  console.log('- Orders: http://localhost:3000/api/orders');
}
bootstrap();
