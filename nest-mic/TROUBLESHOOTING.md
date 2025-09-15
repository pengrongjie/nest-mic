# 故障排除指南

## 常见问题及解决方案

### 1. TypeScript编译错误

**问题**: 出现 `TS2395: Individual declarations in merged declaration 'ServiceName' must be all exported or all local` 错误

**解决方案**: 已修复接口名称冲突问题

- 将 `UserService` 接口重命名为 `IUserService`
- 将 `ProductService` 接口重命名为 `IProductService`
- 将 `OrderService` 接口重命名为 `IOrderService`

### 2. 服务启动失败

**检查步骤**:

1. **检查端口占用**:

   ```bash
   # Windows
   netstat -ano | findstr :3000
   netstat -ano | findstr :5001
   netstat -ano | findstr :5002
   netstat -ano | findstr :5003

   # 如果端口被占用，终止进程
   taskkill /PID <进程ID> /F
   ```

2. **检查依赖安装**:

   ```bash
   # 确保每个服务都安装了依赖
   cd services/user-service && npm install
   cd ../product-service && npm install
   cd ../order-service && npm install
   cd ../../gateway && npm install
   ```

3. **检查Node.js版本**:
   ```bash
   node --version
   # 确保版本 >= 16
   ```

### 3. gRPC连接问题

**问题**: 微服务之间无法通信

**解决方案**:

1. 确保所有微服务都已启动
2. 检查proto文件路径是否正确
3. 确保端口配置正确

### 4. API测试失败

**问题**: `node test-api.js` 报错

**解决方案**:

1. **使用改进的启动脚本**:

   ```bash
   start-services-improved.bat
   ```

2. **等待服务完全启动**:
   - 等待所有服务显示 "Found 0 errors"
   - 等待看到 "Service is running on port XXXX" 消息

3. **使用简单测试**:

   ```bash
   node simple-test.js
   ```

4. **检查服务状态**:
   ```bash
   node check-services.js
   ```

### 5. 手动启动服务

如果自动启动脚本有问题，可以手动启动：

1. **启动用户服务**:

   ```bash
   cd services/user-service
   npm run start:dev
   ```

2. **启动商品服务** (新终端):

   ```bash
   cd services/product-service
   npm run start:dev
   ```

3. **启动订单服务** (新终端):

   ```bash
   cd services/order-service
   npm run start:dev
   ```

4. **启动API网关** (新终端):
   ```bash
   cd gateway
   npm run start:dev
   ```

### 6. 验证服务状态

**检查服务是否正常运行**:

1. **API Gateway**: 访问 http://localhost:3000
2. **用户服务**: 检查端口5001是否开放
3. **商品服务**: 检查端口5002是否开放
4. **订单服务**: 检查端口5003是否开放

### 7. 日志分析

**查看服务日志**:

- 每个服务窗口会显示启动日志
- 查找 "Found 0 errors" 确认编译成功
- 查找 "Service is running on port XXXX" 确认服务启动

### 8. 常见错误信息

**"Cannot find module"**:

- 运行 `npm install` 安装依赖

**"Port already in use"**:

- 终止占用端口的进程
- 或修改服务端口配置

**"gRPC connection failed"**:

- 检查微服务是否都已启动
- 检查proto文件路径

**"ECONNREFUSED"**:

- 服务未启动或端口配置错误

## 推荐的启动顺序

1. 使用 `start-services-improved.bat` 启动所有服务
2. 等待所有服务显示启动成功消息
3. 运行 `node check-services.js` 检查服务状态
4. 运行 `node simple-test.js` 进行简单测试
5. 运行 `node test-api.js` 进行完整测试

## 联系支持

如果问题仍然存在，请提供：

1. 错误消息的完整内容
2. 服务启动日志
3. Node.js版本信息
4. 操作系统信息

