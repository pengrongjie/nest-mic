# 快速启动指南

## 🚀 一键启动所有服务

### Windows用户

```bash
start-services.bat
```

### Linux/Mac用户

```bash
./start-services.sh
```

## 📋 手动启动步骤

### 1. 安装依赖

```bash
# 安装根项目依赖
npm install

# 安装各服务依赖
cd services/user-service && npm install
cd ../product-service && npm install
cd ../order-service && npm install
cd ../../gateway && npm install
```

### 2. 启动服务 (按顺序)

#### 启动用户服务

```bash
cd services/user-service
npm run start:dev
```

#### 启动商品服务 (新终端)

```bash
cd services/product-service
npm run start:dev
```

#### 启动订单服务 (新终端)

```bash
cd services/order-service
npm run start:dev
```

#### 启动API网关 (新终端)

```bash
cd gateway
npm run start:dev
```

## 🧪 测试服务

### 运行测试脚本

```bash
node test-api.js
```

### 手动测试API

#### 创建用户

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "email": "test@example.com",
    "phone": "1234567890",
    "address": "123 Test St"
  }'
```

#### 创建商品

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest iPhone",
    "price": 999.99,
    "stock": 100,
    "category": "Electronics",
    "image_url": "https://example.com/iphone15.jpg"
  }'
```

#### 创建订单

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "items": [
      {
        "product_id": 1,
        "product_name": "iPhone 15",
        "price": 999.99,
        "quantity": 1,
        "total": 999.99
      }
    ],
    "shipping_address": "123 Test St"
  }'
```

## 🐳 Docker启动

```bash
# 构建并启动所有服务
docker-compose up --build

# 后台运行
docker-compose up -d --build
```

## 📊 服务状态检查

访问以下URL检查服务状态：

- API Gateway: http://localhost:3000
- User Service: http://localhost:5001 (gRPC)
- Product Service: http://localhost:5002 (gRPC)
- Order Service: http://localhost:5003 (gRPC)

## 🔧 故障排除

### 常见问题

1. **端口被占用**
   - 检查端口5001、5002、5003、3000是否被占用
   - 使用 `netstat -ano | findstr :3000` (Windows) 或 `lsof -i :3000` (Mac/Linux)

2. **依赖安装失败**
   - 确保Node.js版本 >= 16
   - 清除npm缓存: `npm cache clean --force`

3. **gRPC连接失败**
   - 检查proto文件路径
   - 确保服务按顺序启动

4. **服务启动失败**
   - 查看控制台错误信息
   - 检查package.json依赖是否正确

### 日志查看

每个服务都会在控制台输出日志，包括：

- 服务启动信息
- gRPC连接状态
- API请求日志
- 错误信息

## 📝 开发建议

1. **使用Postman或Insomnia**测试API
2. **查看控制台日志**了解服务状态
3. **使用浏览器开发者工具**调试HTTP请求
4. **修改代码后自动重启** (开发模式)

## 🎯 下一步

- 添加数据库集成
- 实现认证授权
- 添加日志和监控
- 实现服务发现
- 添加单元测试
