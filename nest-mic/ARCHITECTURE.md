# 微服务架构说明

## 整体架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        API Gateway                          │
│                     (Port: 3000)                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   /users    │  │ /products   │  │   /orders   │        │
│  │   路由      │  │    路由     │  │    路由     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
           │                    │                    │
           │ gRPC               │ gRPC               │ gRPC
           │                    │                    │
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ User Service│    │Product Service│   │Order Service│
│ (Port: 5001)│    │ (Port: 5002) │   │ (Port: 5003)│
└─────────────┘    └─────────────┘    └─────────────┘
```

## 服务通信流程

1. **客户端请求** → API Gateway (HTTP)
2. **API Gateway** → 微服务 (gRPC)
3. **微服务处理** → 返回结果 (gRPC)
4. **API Gateway** → 客户端 (HTTP)

## 技术栈

- **框架**: NestJS
- **通信协议**: gRPC
- **API协议**: HTTP REST
- **语言**: TypeScript
- **数据存储**: 内存存储 (演示用)

## 服务职责

### API Gateway

- 统一API入口
- 请求路由
- 协议转换 (HTTP ↔ gRPC)
- 负载均衡 (可扩展)
- 认证授权 (可扩展)

### User Service

- 用户管理
- 用户信息CRUD
- 用户验证

### Product Service

- 商品管理
- 商品信息CRUD
- 库存管理
- 商品分类

### Order Service

- 订单管理
- 订单创建和状态更新
- 订单查询
- 用户订单关联

## 数据流

### 创建订单流程

1. 客户端发送订单创建请求到API Gateway
2. API Gateway通过gRPC调用Order Service
3. Order Service验证用户ID和商品ID
4. Order Service通过gRPC调用User Service验证用户
5. Order Service通过gRPC调用Product Service验证商品和库存
6. Order Service创建订单
7. Order Service通过gRPC调用Product Service更新库存
8. 返回订单创建结果

## 扩展性考虑

### 水平扩展

- 每个微服务可以独立扩展
- 使用负载均衡器分发请求
- 无状态服务设计

### 垂直扩展

- 根据业务需求调整服务资源
- 独立部署和更新

### 服务发现

- 当前使用硬编码地址
- 生产环境建议使用Consul、Eureka等

## 监控和日志

### 建议添加

- 分布式链路追踪 (Jaeger、Zipkin)
- 指标监控 (Prometheus + Grafana)
- 日志聚合 (ELK Stack)
- 健康检查端点

## 安全考虑

### 当前状态

- 无认证授权
- 无数据加密
- 无输入验证

### 建议改进

- JWT认证
- API限流
- 输入验证和清理
- HTTPS/TLS加密
- 服务间认证

## 部署策略

### 开发环境

- 本地启动所有服务
- 使用启动脚本

### 生产环境

- Docker容器化
- Kubernetes编排
- CI/CD流水线
- 蓝绿部署

## 故障处理

### 服务降级

- 熔断器模式
- 超时处理
- 重试机制

### 数据一致性

- 分布式事务 (Saga模式)
- 事件驱动架构
- 最终一致性
