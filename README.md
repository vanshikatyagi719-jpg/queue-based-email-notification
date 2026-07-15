# Queue-Based Email Notification Service

A backend project demonstrating asynchronous task processing using **BullMQ**, **Redis**, and **Express.js**. Instead of processing tasks synchronously, the application adds email jobs to a queue, where background workers process them independently using the Producer–Consumer architecture.

## Features

- Asynchronous job processing using BullMQ
- Redis-backed message queue
- REST API for job creation
- Background worker for processing queued jobs
- Automatic retries with exponential backoff
- Queue event monitoring
- Concurrent job processing
- Job status tracking API
- Producer–Consumer architecture

---

## Tech Stack

- Node.js
- Express.js
- BullMQ
- Redis
- ioredis

---

## Architecture

```
                Client
                   │
                   ▼
        POST /signup Request
                   │
                   ▼
           Express API Server
                   │
                   ▼
        BullMQ Queue (Producer)
                   │
                   ▼
               Redis Queue
                   │
                   ▼
          BullMQ Worker (Consumer)
                   │
                   ▼
      Process Welcome Email Task
```

---

## Project Structure

```
queue-demo/
│
├── src/
│   ├── api.js
│   ├── queue.js
│   └── worker.js
│
├── package.json
└── README.md
```

---

## Workflow

1. Client sends a signup request.
2. Express API creates a BullMQ job.
3. Job is stored inside Redis.
4. API immediately responds with a Job ID.
5. Worker continuously listens for new jobs.
6. Worker processes the queued job.
7. Failed jobs are retried automatically.
8. Queue events log successful and failed jobs.
9. Clients can query the API to check job status.

---

## API Endpoints

### Create Job

**POST** `/signup`

### Request Body

```json
{
  "name": "Vanshika",
  "email": "vanshika@gmail.com"
}
```

### Response

```json
{
    "message":"Signup received",
    "jobId":"7"
}
```

---

### Check Job Status

**GET** `/job/:id`

Example:

```
GET /job/7
```

Response

```json
{
    "id":"7",
    "name":"welcome-email",
    "state":"completed",
    "attempts":1,
    "createdAt":"2026-07-15T09:30:20.000Z"
}
```

---

## Reliability Features

- Queue-based asynchronous processing
- 3 automatic retry attempts
- Exponential backoff strategy
- Concurrent worker execution (5 workers)
- Queue monitoring using QueueEvents
- Automatic cleanup of completed and failed jobs

---

## Installation

Clone the repository

```bash
git clone https://github.com/<your-github-username>/queue-demo.git
```

Install dependencies

```bash
npm install
```

Run Redis

```bash
docker run -d --name redis -p 6379:6379 redis
```

Start the API Server

```bash
npm run api
```

Start the Worker

```bash
npm run worker
```

---

## Concepts Demonstrated

- Queue-Based Systems
- Producer–Consumer Architecture
- Background Job Processing
- Asynchronous Programming
- Redis Queues
- Retry Mechanism
- Exponential Backoff
- Concurrent Workers
- Event-Driven Processing
- REST APIs

---

## Future Enhancements

- Integrate Nodemailer for real email delivery
- Add Bull Board dashboard for queue monitoring
- Support delayed and scheduled jobs
- Add priority queues
- Docker Compose setup
- Email templates
- Dead Letter Queue (DLQ)
- Authentication and authorization

---

## Author

**Vanshika Tyagi**

GitHub: https://github.com/vanshikatyagi719-jpg