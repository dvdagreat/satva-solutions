# 🚀 Monorepo for API Gateway, Authorizer & Invoice Service

This repository contains the **folder structure and architectural flow** for a microservices-based system, using **pnpm workspaces** and **TypeScript**.

⚠ **Note:** This project is **only a structural skeleton** – there is **no actual business logic implemented**.  
The purpose is to demonstrate **how the services and shared modules are organized** and how a real implementation could be wired together.

It includes 3 main applications and 2 shared modules to enable reusability and maintainability.

---

## 📦 **Points of Interest (`Code to lookout for`)**

- User registration flow in authorizer
- Invoice Create flow in invoice-service
- Both app.ts and invoice router in api-gateway
- Both of the shared libraries ./modules/@satva/\*

---

## 📦 Applications

### 1. **API Gateway (`apps/api-gateway`)**

- Entry point for all external traffic.
- Routes requests to the respective services.
- Can perform request validation and request throttling.

### 2. **Authorizer (`apps/authorizer`)**

- Manages authentication (JWT, OAuth, etc.).
- Handles role-based and permission-based access control.
- Issues tokens and validates incoming requests.

### 3. **Invoice Service (`apps/invoice-service`)**

- Handles all invoice-related operations.
- Listens to events from other services (e.g., `InvoiceCreatedEvent`).
- Integrates with external systems for billing.

---

## 📦 Shared Modules

### 1. **Events (`modules/@satva/events`)**

- Defines event types and payloads.
- Works with message brokers (RabbitMQ, Kafka, etc.).

### 2. **Middleware (`modules/@satva/middleware`)**

- Reusable middleware for:
  - Error handling
  - Logging
  - Request validation
- Shared across services to maintain consistency.

---

## ⚙️ Tech Stack

- **Language:** TypeScript
- **Package Manager:** [pnpm](https://pnpm.io/)
- **Workspace Management:** pnpm workspaces
- **Message Broker:** RabbitMQ / Kafka (as per requirement)
- **Frameworks:** Express.js

---
