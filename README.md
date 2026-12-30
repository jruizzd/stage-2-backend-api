# stage-2-backend-api

## About

The Radiology PACS Backend API is a RESTful server application designed to support radiology imaging workflows. The API provides secure user authentication and access to radiology-related resources while integrating with FDA device information.

This project was built using Node.js, Express, MongoDB, and Mongoose following REST API development best practices.

## Features

User registration and authentication
JWT-based authorization
Secure password hashing with bcryptjs
Protected API routes
MongoDB database integration with Mongoose
FDA device search functionality
Request validation using Celebrate and Joi
Centralized error handling
RESTful API architecture
Technologies Used
Node.js
Express.js
MongoDB
Mongoose
JWT (jsonwebtoken)
bcryptjs
Celebrate
Joi
Validator.js
Nodemon

### Deployment

The backend is connected to GitHub through Google Cloud Build
for continuous deployment.

## Live Backend Deployment

The Radiology PACS Backend API is deployed on Google Cloud Run.

**Deployment URL:**
https://radiology-pacs-api-423133509280.us-central1.run.app

### Deployment Status

- Express.js backend deployed successfully.
- Public API endpoint is accessible.
- Protected endpoints require JWT authentication.
- MongoDB is running on a Google Cloud VM.
- Cloud database connectivity and authenticated functionality
  are still being verified.
