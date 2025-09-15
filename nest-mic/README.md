# E-commerce Microservices with NestJS and gRPC

这是一个基于NestJS和gRPC的电商微服务项目演示，包含用户服务、商品服务、订单服务和API网关。

## 项目结构

```
nest-mic/
├── proto/                    # gRPC协议定义文件
│   ├── user.proto
│   ├── product.proto
│   └── order.proto
├── services/                 # 微服务
│   ├── user-service/         # 用户服务 (端口: 5001)
│   ├── product-service/      # 商品服务 (端口: 5002)
│   └── order-service/       # 订单服务 (端口: 5003)
├── gateway/                  # API网关 (端口: 3000)
├── start-services.bat       # Windows启动脚本
├── start-services.sh        # Linux/Mac启动脚本
└── README.md
```

## 服务说明

### 用户服务 (User Service)

- **端口**: 5001
- **功能**: 用户管理
- **API**:
  - 创建用户
  - 获取用户信息
  - 更新用户信息
  - 删除用户
  - 用户列表

### 商品服务 (Product Service)

- **端口**: 5002
- **功能**: 商品管理
- **API**:
  - 创建商品
  - 获取商品信息
  - 更新商品信息
  - 删除商品
  - 商品列表
  - 更新库存

### 订单服务 (Order Service)

- **端口**: 5003
- **功能**: 订单管理
- **API**:
  - 创建订单
  - 获取订单信息
  - 更新订单状态
  - 订单列表
  - 用户订单列表

### API网关 (Gateway)

- **端口**: 3000
- **功能**: 统一API入口，路由到各个微服务
- **路由**:
  - `/users/*` -> 用户服务
  - `/products/*` -> 商品服务
  - `/orders/*` -> 订单服务

## 快速开始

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

### 2. 启动服务

#### Windows

```bash
start-services.bat
```

#### Linux/Mac

```bash
./start-services.sh
```

#### 手动启动

```bash
# 启动用户服务
cd services/user-service
npm run start:dev

# 启动商品服务 (新终端)
cd services/product-service
npm run start:dev

# 启动订单服务 (新终端)
cd services/order-service
npm run start:dev

# 启动API网关 (新终端)
cd gateway
npm run start:dev
```

## API使用示例

### 用户管理

```bash
# 创建用户
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St"
  }'

# 获取用户
curl http://localhost:3000/users/1

# 更新用户
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_updated",
    "email": "john.updated@example.com"
  }'

# 用户列表
curl http://localhost:3000/users?page=1&limit=10
```

### 商品管理

```bash
# 创建商品
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest iPhone model",
    "price": 999.99,
    "stock": 100,
    "category": "Electronics",
    "image_url": "https://example.com/iphone15.jpg"
  }'

# 获取商品
curl http://localhost:3000/products/1

# 商品列表
curl http://localhost:3000/products?page=1&limit=10&category=Electronics

# 更新库存
curl -X PUT http://localhost:3000/products/1/stock \
  -H "Content-Type: application/json" \
  -d '{"quantity": -5}'
```

### 订单管理

```bash
# 创建订单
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
    "shipping_address": "123 Main St"
  }'

# 获取订单
curl http://localhost:3000/orders/1

# 更新订单状态
curl -X PUT http://localhost:3000/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "shipped"}'

# 用户订单列表
curl http://localhost:3000/orders/user/1?page=1&limit=10
```

## 技术栈

- **框架**: NestJS
- **通信协议**: gRPC
- **语言**: TypeScript
- **包管理**: npm

## 开发说明

### gRPC协议文件

所有服务间的通信都通过gRPC协议进行，协议定义在`proto/`目录下：

- `user.proto`: 用户服务接口定义
- `product.proto`: 商品服务接口定义
- `order.proto`: 订单服务接口定义

### 服务发现

当前实现使用硬编码的服务地址，生产环境建议使用服务发现机制（如Consul、Eureka等）。

### 数据存储

当前使用内存存储，生产环境建议使用数据库（如PostgreSQL、MongoDB等）。

## 扩展功能

可以考虑添加以下功能：

- 认证和授权服务
- 支付服务
- 库存管理服务
- 通知服务
- 日志和监控
- 服务发现和配置中心
- 数据库集成
- 缓存层
- 消息队列

## 故障排除

1. **端口冲突**: 确保端口5001、5002、5003、3000未被占用
2. **依赖安装失败**: 确保Node.js版本 >= 16
3. **gRPC连接失败**: 检查proto文件路径是否正确
4. **服务启动失败**: 查看控制台错误信息，检查依赖是否正确安装
