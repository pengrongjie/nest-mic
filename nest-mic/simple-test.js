const axios = require('axios');

async function simpleTest() {
  console.log('🧪 简单API测试...\n');

  try {
    // 等待一下让服务完全启动
    console.log('等待服务启动...');
    await new Promise((resolve) => setTimeout(resolve, 10000));

    console.log('测试API Gateway连接...');

    // 尝试访问API Gateway根路径
    try {
      const response = await axios.get('http://localhost:3000/api', {
        timeout: 5000,
      });
      console.log('✅ API Gateway 响应:', response.status);
    } catch (error) {
      console.log('❌ API Gateway 无法访问:', error.message);
      return;
    }

    // 测试创建用户
    console.log('\n测试创建用户...');
    try {
      const userResponse = await axios.post(
        'http://localhost:3000/api/users',
        {
          username: 'test_user',
          email: 'test@example.com',
          phone: '1234567890',
          address: '123 Test St',
        },
        { timeout: 10000 },
      );

      console.log('✅ 用户创建成功:', userResponse.data);

      // 测试获取用户
      console.log('\n测试获取用户...');
      const getUserResponse = await axios.get(
        `http://localhost:3000/api/users/${userResponse.data.data.id}`,
        { timeout: 5000 },
      );
      console.log('✅ 用户获取成功:', getUserResponse.data);
    } catch (error) {
      console.log('❌ 用户操作失败:', error.response?.data || error.message);
    }
  } catch (error) {
    console.log('❌ 测试失败:', error.message);
  }
}

simpleTest();
