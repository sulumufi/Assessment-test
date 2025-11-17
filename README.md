# MenuWise Senior Backend Developer Test — Nest.js API Extension

This is a **4-hour technical assessment** for a Senior Backend Developer position. You'll extend the existing TypeScript logic test with a complete Nest.js API implementation.

## Setup Instructions

**Prerequisites:**
- Node.js v20 or higher

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run start:dev
   ```

3. **Access the application:**
   - API Documentation (Swagger): http://localhost:3000/docs
   - Health Check: http://localhost:3000/health

## What's Provided

All required interfaces & data are provided in the "supporting-files" directory.
You're welcome to read through any of these files for understanding, they're well documented for you to do so.

### Supporting Files Overview

**"supporting-files/models.ts"**
This file defines all of the data structures needed for the challenge.
Each interface has a description.
We strongly recommend you start by reading this file and understanding the data structures.

**"supporting-files/data-raw.ts"**
This file contains raw data, think of it like a virtual database for this challenge.
You're welcome to look through this file, but you cannot change it and should not directly reference it in your code.

**"supporting-files/data-access.ts"**
This file provides all data-access methods required for the challenge. Think of it like the ORM for the virtual db file.
This is how you can access the data contained within the 'data-raw' virtual database.
You cannot modify this file, but you are expected to use the functions which it exports.

**"supporting-files/helpers.ts"**
This file contains helper functions we've made to reduce the complexity for you.
They're optional, but very useful.

**"supporting-files/testing.ts"**
This file contains the function for executing the test, and the result which we expect you to produce.

## Assessment Requirements

### Current Implementation

The project already includes these endpoint stubs:
- `GET /health` - Health check endpoint (working)
- `GET /recipes/:id/cheapest` - Get cheapest recipe configuration (stub - needs implementation)
- `GET /ingredients/search` - Search ingredients (basic implementation)

### Core Task: Complete 2 Recipe API Endpoints

You must **complete the implementation** of these existing endpoints:

1. **GET /recipes/:id/cheapest** - Calculate and return the cheapest recipe configuration with nutrition data
2. **GET /ingredients/search** - Enhance the existing search with proper filtering and response formatting

### Time Allocation Guide

**Priority 1 - Core Implementation:**

- **2 API Endpoints Implementation**
  - GET /recipes/:id/cheapest
  - GET /ingredients/search

- **DTOs & Validation**
  - Request/response DTOs for all endpoints
  - Validation decorators and rules

- **Swagger Documentation**
  - API documentation with examples

- **Integration Tests**
  - End-to-end API testing to verify correct API responses
  - Test all endpoints with various scenarios
  - Edge case testing and error scenarios

**Priority 2 - Optional Enhancements:**

- ✅ **Unit Tests** - Test coverage for controllers and services
- ✅ **Advanced Error Handling** - Custom exception scenarios
- ✅ **Performance Optimizations** - Caching, pagination improvements

### Bonus Points For

- ✅ **High quality comments** - Explaining what your work is doing & why
- ✅ **Efficient data structures and algorithms** - Optimal performance solutions
- ✅ **Clean & understandable code** - Well-organized, readable implementation

### Submission Guidelines

- Complete as much as possible within the 4-hour timeframe
- **Quality over quantity** - Better to have two well-implemented endpoints than incomplete features
- **Integration tests are mandatory** to demonstrate API result accuracy
- **Implement actual business logic** - Don't leave stub implementations
- Document any assumptions or trade-offs made
- Include a brief summary of your implementation approach
- Please read and understand the AI Policy included. Provide detail how you have used this.

Good luck! 🚀