# Docker-Learning-

A beginner-friendly Docker project that demonstrates how to containerize a Node.js application and connect it to a MongoDB database using Docker. This project covers the fundamental Docker concepts required to build, run, and manage multi-container applications.

---

## 📚 Topics Covered

- Docker Images
- Docker Containers
- Dockerfile
- .dockerignore
- Docker Hub
- Docker Networks
- Docker Volumes
- Port Binding
- Environment Variables
- Container Logs
- Docker Exec
- MongoDB Container
- Node.js Container
- Container-to-Container Communication
- Persistent Data using Docker Volumes

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker

---

## 📂 Project Structure

```
.
├── Dockerfile
├── .dockerignore
├── .env
├── package.json
├── package-lock.json
└── index.js
```

---

## 🚀 Features

- Containerized Express.js API
- MongoDB running inside a Docker container
- Persistent MongoDB data using Docker Volumes
- Custom Docker Network for container communication
- Environment variables using `.env`
- REST API to create and fetch users

---

## 🐳 Docker Concepts Practiced

### 1. Build Docker Image

```bash
docker build -t my-node-app .
```

---

### 2. Create Docker Network

```bash
docker network create my-network
```

---

### 3. Create Docker Volume

```bash
docker volume create mongo-data
```

---

### 4. Run MongoDB Container

```bash
docker run -d --name mongodb --network my-network -v mongo-data:/data/db -p 27017:27017 mongo
```

---

### 5. Run Node.js Container

```bash
docker run -d --name backend --network my-network --env-file .env -p 3000:3000 my-node-app
```

---

### 6. View Running Containers

```bash
docker ps
```

---

### 7. View Container Logs

```bash
docker logs backend
```

```bash
docker logs mongodb
```

---

### 8. Open Shell Inside Container

```bash
docker exec -it backend sh
```

---

### 9. Stop Containers

```bash
docker stop backend mongodb
```

---

### 10. Start Containers

```bash
docker start backend mongodb
```

---

### 11. Remove Containers

```bash
docker rm backend mongodb
```

---

## 🌐 API Endpoints

### Home

```
GET /
```

Response

```
Hello, World!
```

---

### Create User

```
POST /users
```

Request Body

```json
{
  "name": "John Doe",
  "age": 25,
  "email": "john@example.com"
}
```

---

### Get Users

```
GET /users
```

Returns all users stored in MongoDB.

---

## 🔄 Architecture

```
                Browser
                    │
                    ▼
          http://localhost:3000
                    │
                    ▼
          Node.js Container
                    │
           Docker Network
                    │
                    ▼
         MongoDB Container
                    │
           Docker Volume
                    │
          Persistent Database
```

---

## 📖 What I Learned

- How Docker Images are created using a Dockerfile.
- How Docker Containers are created from images.
- Difference between Images and Containers.
- Importance of `.dockerignore`.
- Using official images from Docker Hub.
- Creating custom Docker Networks.
- Communicating between containers using container names.
- Persisting data using Docker Volumes.
- Publishing ports using Port Binding.
- Passing configuration through Environment Variables.
- Viewing logs of running containers.
- Opening an interactive shell inside containers.
- Difference between `docker stop`, `docker start`, and `docker rm`.
- Understanding that containers are temporary while volumes store persistent data.

---

## ▶️ Run the Project

### Clone Repository

```bash
git clone https://github.com/freezing-nikhil/Docker-Learning-/edit/main/README.md
```

---

### Build Image

```bash
docker build -t my-node-app .
```

---

### Create Network

```bash
docker network create my-network
```

---

### Create Volume

```bash
docker volume create mongo-data
```

---

### Start MongoDB

```bash
docker run -d --name mongodb --network my-network -v mongo-data:/data/db -p 27017:27017 mongo
```

---

### Start Backend

```bash
docker run -d --name backend --network my-network --env-file .env -p 3000:3000 my-node-app
```

---

Visit:

```
http://localhost:3000
```

---

## 🎯 Future Improvements

- Docker Compose
- Multi-stage Docker Builds
- Bind Mounts
- Nginx Reverse Proxy
- Redis Integration
- Complete MERN Stack Containerization
- CI/CD with GitHub Actions
- Deploying Docker Containers to Cloud
