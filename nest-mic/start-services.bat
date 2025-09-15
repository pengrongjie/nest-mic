@echo off
echo Starting E-commerce Microservices...

echo.
echo Starting User Service...
start "User Service" cmd /k "cd services\user-service && npm install && npm run start:dev"

timeout /t 3 /nobreak > nul

echo.
echo Starting Product Service...
start "Product Service" cmd /k "cd services\product-service && npm install && npm run start:dev"

timeout /t 3 /nobreak > nul

echo.
echo Starting Order Service...
start "Order Service" cmd /k "cd services\order-service && npm install && npm run start:dev"

timeout /t 3 /nobreak > nul

echo.
echo Starting API Gateway...
start "API Gateway" cmd /k "cd gateway && npm install && npm run start:dev"

echo.
echo All services are starting...
echo User Service: http://localhost:5001
echo Product Service: http://localhost:5002
echo Order Service: http://localhost:5003
echo API Gateway: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul
