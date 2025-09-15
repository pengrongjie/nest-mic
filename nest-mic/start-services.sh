#!/bin/bash

echo "Starting E-commerce Microservices..."

echo ""
echo "Starting User Service..."
gnome-terminal -- bash -c "cd services/user-service && npm install && npm run start:dev; exec bash"

sleep 3

echo ""
echo "Starting Product Service..."
gnome-terminal -- bash -c "cd services/product-service && npm install && npm run start:dev; exec bash"

sleep 3

echo ""
echo "Starting Order Service..."
gnome-terminal -- bash -c "cd services/order-service && npm install && npm run start:dev; exec bash"

sleep 3

echo ""
echo "Starting API Gateway..."
gnome-terminal -- bash -c "cd gateway && npm install && npm run start:dev; exec bash"

echo ""
echo "All services are starting..."
echo "User Service: http://localhost:5001"
echo "Product Service: http://localhost:5002"
echo "Order Service: http://localhost:5003"
echo "API Gateway: http://localhost:3000"
echo ""
echo "Press any key to exit..."
read -n 1
