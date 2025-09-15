@echo off
echo Starting E-commerce Microservices...
echo.

echo Installing dependencies for all services...
echo.

echo Installing User Service dependencies...
cd services\user-service
call npm install
if %errorlevel% neq 0 (
    echo Failed to install User Service dependencies
    pause
    exit /b 1
)
cd ..\..

echo Installing Product Service dependencies...
cd services\product-service
call npm install
if %errorlevel% neq 0 (
    echo Failed to install Product Service dependencies
    pause
    exit /b 1
)
cd ..\..

echo Installing Order Service dependencies...
cd services\order-service
call npm install
if %errorlevel% neq 0 (
    echo Failed to install Order Service dependencies
    pause
    exit /b 1
)
cd ..\..

echo Installing Gateway dependencies...
cd gateway
call npm install
if %errorlevel% neq 0 (
    echo Failed to install Gateway dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo All dependencies installed successfully!
echo.

echo Starting services...
echo.

echo Starting User Service...
start "User Service" cmd /k "cd services\user-service && npm run start:dev"

echo Waiting for User Service to start...
timeout /t 5 /nobreak > nul

echo Starting Product Service...
start "Product Service" cmd /k "cd services\product-service && npm run start:dev"

echo Waiting for Product Service to start...
timeout /t 5 /nobreak > nul

echo Starting Order Service...
start "Order Service" cmd /k "cd services\order-service && npm run start:dev"

echo Waiting for Order Service to start...
timeout /t 5 /nobreak > nul

echo Starting API Gateway...
start "API Gateway" cmd /k "cd gateway && npm run start:dev"

echo.
echo All services are starting...
echo Please wait for all services to fully start before testing...
echo.
echo Service URLs:
echo - User Service: gRPC on port 5001
echo - Product Service: gRPC on port 5002  
echo - Order Service: gRPC on port 5003
echo - API Gateway: HTTP on port 3000
echo.
echo To test the services, run: node test-api.js
echo.
echo Press any key to exit this window...
pause > nul

