## Module

Database Operations & CI/CD Preparation

## Features Implemented

* Database Migration Script
* Database Backup Script
* Database Restore Script
* Database Health Monitoring
* Git Branch Workflow Documentation
* Deployment Documentation

## Technologies Used

* Node.js
* PostgreSQL
* pg
* dotenv

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=flowtrack360
```

## Available Commands

### Health Check

```bash
npm run health
```

### Backup Database

```bash
npm run backup
```

### Restore Database

```bash
npm run restore
```

## Project Structure

```text
migrations/
scripts/
docs/
backups/
```

