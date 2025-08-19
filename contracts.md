# OKAMI Frontend-Backend Integration Contracts

## Overview
This document outlines the API contracts and integration protocols between the OKAMI frontend and backend systems.

## Current Mock Data Structure

### 1. Brand Information
```javascript
brandInfo = {
  name: "OKAMI",
  tagline: "Future. Redefined.",
  description: "Experience the next generation of mobile technology..."
}
```

### 2. Hero Data
```javascript
heroData = {
  title: "The Future is Here",
  subtitle: "Introducing OKAMI X1 Pro",
  description: "Revolutionary AI-powered photography...",
  ctaText: "Explore Now"
}
```

### 3. Phone Models
```javascript
phoneModels = [
  {
    id: 1,
    name: "OKAMI X1 Pro",
    tagline: "Flagship Redefined",
    price: "$1,299",
    image: "https://images.unsplash.com/...",
    colors: ["Midnight Black", "Arctic White", "Cosmic Blue"],
    keyFeatures: ["108MP Triple Camera", "6.8\" AMOLED", "5000mAh Battery", "12GB RAM"]
  }
  // ... more models
]
```

### 4. Features
```javascript
features = [
  {
    id: 1,
    icon: "Camera",
    title: "AI-Powered Photography",
    description: "Revolutionary computational photography..."
  }
  // ... more features
]
```

### 5. Specifications
```javascript
specifications = {
  "OKAMI X1 Pro": {
    display: "6.8\" Super AMOLED, 3200×1440, 120Hz",
    processor: "OKAMI Quantum 9000, 3nm",
    memory: "12GB LPDDR5X RAM, 512GB Storage",
    camera: "108MP Main + 48MP Ultra-wide + 12MP Telephoto",
    battery: "5000mAh with 100W HyperCharge",
    os: "OkamiOS 14 based on Android 14"
  }
}
```

## Backend API Endpoints

### Base URL: `${BACKEND_URL}/api`

### 1. Brand & Hero Data
- **GET** `/brand` - Get brand information and hero data
- **Response**: 
```json
{
  "brand": { ... },
  "hero": { ... }
}
```

### 2. Phone Models
- **GET** `/phones` - Get all phone models
- **GET** `/phones/:id` - Get specific phone model
- **Response**:
```json
{
  "phones": [ ... ],
  "total": 3
}
```

### 3. Features
- **GET** `/features` - Get all features
- **Response**:
```json
{
  "features": [ ... ]
}
```

### 4. Specifications
- **GET** `/specifications` - Get all specifications
- **GET** `/specifications/:model` - Get specs for specific model
- **Response**:
```json
{
  "specifications": { ... }
}
```

### 5. Innovations
- **GET** `/innovations` - Get innovation data
- **Response**:
```json
{
  "innovations": [ ... ]
}
```

## MongoDB Collections

### 1. `brand_info`
```javascript
{
  _id: ObjectId,
  name: String,
  tagline: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. `hero_data`
```javascript
{
  _id: ObjectId,
  title: String,
  subtitle: String,
  description: String,
  ctaText: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. `phones`
```javascript
{
  _id: ObjectId,
  id: Number,
  name: String,
  tagline: String,
  price: String,
  image: String,
  colors: [String],
  keyFeatures: [String],
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. `features`
```javascript
{
  _id: ObjectId,
  id: Number,
  icon: String,
  title: String,
  description: String,
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. `specifications`
```javascript
{
  _id: ObjectId,
  model: String,
  specs: {
    display: String,
    processor: String,
    memory: String,
    camera: String,
    battery: String,
    os: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 6. `innovations`
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  order: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Integration Points

### 1. Data Fetching Services
Create `src/services/api.js` with:
- `getBrandData()`
- `getPhoneModels()`
- `getFeatures()`
- `getSpecifications()`
- `getInnovations()`

### 2. Component Updates
- Remove mock data imports
- Add loading states
- Add error handling
- Implement data fetching in useEffect hooks

### 3. Error Handling
- Network errors
- API errors
- Loading states
- Empty states

## Implementation Steps

1. **Backend Development**
   - Create MongoDB models
   - Implement CRUD endpoints
   - Seed database with mock data
   - Add error handling

2. **Frontend Integration**
   - Create API service layer
   - Update components to use API
   - Add loading and error states
   - Remove mock data dependencies

3. **Testing**
   - Test all API endpoints
   - Verify frontend integration
   - Test error scenarios
   - Performance testing

## Notes
- All API responses should include proper error handling
- Frontend should gracefully handle loading and error states
- Database should be seeded with mock data on first run
- All endpoints should return consistent response format