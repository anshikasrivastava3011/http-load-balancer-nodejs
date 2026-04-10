# Basic HTTP Load Balancer

## Project Overview
This project is a beginner-friendly HTTP Load Balancer built using Node.js and Express.js. It distributes incoming client requests across multiple backend servers using the Round Robin algorithm. It also performs health checks and supports failover by skipping unhealthy backend servers.

## Features
- Multiple backend servers
- Single entry point through load balancer
- Round Robin request distribution
- Health check monitoring
- Failover support
- Status endpoint for backend monitoring
- JSON-based responses

## Technologies Used
- Node.js
- Express.js
- Axios

## Project Structure
load-balancer-project
│
├── backend1
│   └── server.js
├── backend2
│   └── server.js
├── backend3
│   └── server.js
├── load-balancer.js
├── package.json
├── package-lock.json
└── README.md

## How It Works
- Client sends request to the load balancer
- Load balancer selects a healthy backend server
- Requests are distributed using Round Robin
- If a backend server fails, it is marked unhealthy
- Traffic is forwarded only to healthy servers

## Endpoints

### Load Balancer
- `/` → forwards request to healthy backend server
- `/status` → shows health status of all backend servers

### Backend Servers
- `/` → returns server response
- `/health` → returns server health status

## How to Run the Project

### Step 1: Install dependencies
```bash
npm install