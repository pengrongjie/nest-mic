const axios = require('axios');

async function checkServices() {
  console.log('🔍 检查服务状态...\n');

  const services = [
    { name: 'API Gateway', url: 'http://localhost:3000', type: 'HTTP' },
    { name: 'User Service', url: 'http://localhost:5001', type: 'gRPC' },
    { name: 'Product Service', url: 'http://localhost:5002', type: 'gRPC' },
    { name: 'Order Service', url: 'http://localhost:5003', type: 'gRPC' },
  ];

  for (const service of services) {
    try {
      if (service.type === 'HTTP') {
        await axios.get(service.url, { timeout: 2000 });
        console.log(`✅ ${service.name} (${service.type}) 运行正常`);
      } else {
        // gRPC服务无法直接通过HTTP检查，这里只是检查端口是否开放
        const net = require('net');
        const client = new net.Socket();

        await new Promise((resolve, reject) => {
          client.connect(
            parseInt(service.url.split(':')[2]),
            'localhost',
            () => {
              client.destroy();
              resolve();
            },
          );

          client.on('error', reject);
          client.setTimeout(2000, () => {
            client.destroy();
            reject(new Error('Timeout'));
          });
        });

        console.log(`✅ ${service.name} (${service.type}) 端口开放`);
      }
    } catch (error) {
      console.log(`❌ ${service.name} (${service.type}) 未启动或无法访问`);
    }
  }
  console.log('');
}

checkServices();

