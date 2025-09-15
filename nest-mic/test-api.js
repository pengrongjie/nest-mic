const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
  console.log('🚀 开始测试电商微服务API...\n');

  try {
    // 1. 创建用户
    console.log('1. 创建用户...');
    const userResponse = await axios.post(`${BASE_URL}/users`, {
      username: 'test_user',
      email: 'test@example.com',
      phone: '1234567890',
      address: '123 Test St',
    });
    console.log('✅ 用户创建成功:', userResponse.data);
    const userId = userResponse.data.data.id;

    // 2. 创建商品
    console.log('\n2. 创建商品...');
    const productResponse = await axios.post(`${BASE_URL}/products`, {
      name: 'Test Product',
      description: 'A test product',
      price: 99.99,
      stock: 50,
      category: 'Test',
      image_url: 'https://example.com/test.jpg',
    });
    console.log('✅ 商品创建成功:', productResponse.data);
    const productId = productResponse.data.data.id;

    // 3. 创建订单
    console.log('\n3. 创建订单...');
    const orderResponse = await axios.post(`${BASE_URL}/orders`, {
      user_id: userId,
      items: [
        {
          product_id: productId,
          product_name: 'Test Product',
          price: 99.99,
          quantity: 2,
          total: 199.98,
        },
      ],
      shipping_address: '123 Test St',
    });
    console.log('✅ 订单创建成功:', orderResponse.data);
    const orderId = orderResponse.data.data.id;

    // 4. 获取用户信息
    console.log('\n4. 获取用户信息...');
    const getUserResponse = await axios.get(`${BASE_URL}/users/${userId}`);
    console.log('✅ 用户信息:', getUserResponse.data);

    // 5. 获取商品信息
    console.log('\n5. 获取商品信息...');
    const getProductResponse = await axios.get(
      `${BASE_URL}/products/${productId}`,
    );
    console.log('✅ 商品信息:', getProductResponse.data);

    // 6. 获取订单信息
    console.log('\n6. 获取订单信息...');
    const getOrderResponse = await axios.get(`${BASE_URL}/orders/${orderId}`);
    console.log('✅ 订单信息:', getOrderResponse.data);

    // 7. 更新订单状态
    console.log('\n7. 更新订单状态...');
    const updateOrderResponse = await axios.put(
      `${BASE_URL}/orders/${orderId}/status`,
      {
        status: 'shipped',
      },
    );
    console.log('✅ 订单状态更新成功:', updateOrderResponse.data);

    // 8. 获取用户订单列表
    console.log('\n8. 获取用户订单列表...');
    const userOrdersResponse = await axios.get(
      `${BASE_URL}/orders/user/${userId}`,
    );
    console.log('✅ 用户订单列表:', userOrdersResponse.data);

    // 9. 更新商品库存
    console.log('\n9. 更新商品库存...');
    const updateStockResponse = await axios.put(
      `${BASE_URL}/products/${productId}/stock`,
      {
        quantity: -2,
      },
    );
    console.log('✅ 库存更新成功:', updateStockResponse.data);

    console.log('\n🎉 所有API测试通过！');
  } catch (error) {
    console.error('❌ 测试失败:', error.response?.data || error.message);
  }
}

// 检查服务是否启动
async function checkServices() {
  console.log('🔍 检查服务状态...\n');

  const services = [
    { name: 'API Gateway', url: 'http://localhost:3000' },
    { name: 'User Service', url: 'http://localhost:5001' },
    { name: 'Product Service', url: 'http://localhost:5002' },
    { name: 'Order Service', url: 'http://localhost:5003' },
  ];

  for (const service of services) {
    try {
      await axios.get(service.url, { timeout: 2000 });
      console.log(`✅ ${service.name} 运行正常`);
    } catch (error) {
      console.log(`❌ ${service.name} 未启动或无法访问`);
    }
  }
  console.log('');
}

async function main() {
  await checkServices();
  await testAPI();
}

main();
