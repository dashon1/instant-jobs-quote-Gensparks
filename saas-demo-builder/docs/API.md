
# API Documentation - SaaS Demo Builder

Complete reference for the SaaS Demo Builder REST API.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Authentication](#authentication)
3. [Demos API](#demos-api)
4. [Steps API](#steps-api)
5. [Analytics API](#analytics-api)
6. [Brand API](#brand-api)
7. [Embed API](#embed-api)
8. [Error Handling](#error-handling)
9. [Rate Limiting](#rate-limiting)
10. [SDKs and Examples](#sdks-and-examples)

## Getting Started

### Base URL
```
https://your-domain.com/api
```

### API Version
Current version: `v1`

### Content Type
All API requests should use:
```
Content-Type: application/json
```

### Response Format
All responses are returned in JSON format:
```json
{
  "data": {}, 
  "message": "Success",
  "timestamp": "2025-08-14T16:00:00Z"
}
```

## Authentication

Currently, the API uses session-based authentication. Future versions will support API keys.

### Session Authentication
Include cookies from logged-in session:
```javascript
fetch('/api/demos', {
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json'
  }
});
```

## Demos API

### List All Demos
Retrieve all demos for the authenticated user.

**Endpoint:** `GET /api/demos`

**Response:**
```json
{
  "data": [
    {
      "id": "cuid123",
      "title": "Product Walkthrough",
      "description": "Complete product overview demo",
      "isPublished": true,
      "createdAt": "2025-08-14T10:00:00Z",
      "updatedAt": "2025-08-14T15:30:00Z",
      "userId": "user123",
      "startUrl": "https://app.example.com/dashboard",
      "targetSelector": "#main-content",
      "steps": [
        {
          "id": "step1",
          "order": 1,
          "title": "Welcome",
          "content": "Welcome to our product tour!"
        }
      ],
      "brand": {
        "primaryColor": "#3B82F6",
        "fontFamily": "Inter"
      },
      "_count": {
        "analytics": 150
      }
    }
  ]
}
```

### Get Single Demo
Retrieve a specific demo by ID.

**Endpoint:** `GET /api/demos/{demoId}`

**Parameters:**
- `demoId` (string): Unique demo identifier

**Response:**
```json
{
  "data": {
    "id": "cuid123",
    "title": "Product Walkthrough",
    "description": "Complete product overview demo",
    "isPublished": true,
    "createdAt": "2025-08-14T10:00:00Z",
    "updatedAt": "2025-08-14T15:30:00Z",
    "userId": "user123",
    "startUrl": "https://app.example.com/dashboard",
    "targetSelector": "#main-content",
    "steps": [
      {
        "id": "step1",
        "demoId": "cuid123",
        "order": 1,
        "title": "Welcome",
        "content": "Welcome to our product tour!",
        "selector": "#welcome-section",
        "position": "BOTTOM",
        "isInteractive": false,
        "autoAdvance": true,
        "advanceDelay": 3000,
        "createdAt": "2025-08-14T10:00:00Z",
        "updatedAt": "2025-08-14T10:00:00Z"
      }
    ],
    "brand": {
      "id": "brand1",
      "demoId": "cuid123",
      "primaryColor": "#3B82F6",
      "secondaryColor": "#1F2937",
      "accentColor": "#10B981",
      "textColor": "#374151",
      "backgroundColor": "#FFFFFF",
      "fontFamily": "Inter",
      "fontSize": "14px",
      "logoUrl": null,
      "logoWidth": 120,
      "logoHeight": 40,
      "tooltipBorderRadius": 8,
      "tooltipShadow": true
    },
    "user": {
      "id": "user123",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Create Demo
Create a new demo.

**Endpoint:** `POST /api/demos`

**Request Body:**
```json
{
  "title": "New Product Demo",
  "description": "Demonstration of new features",
  "userId": "user123"
}
```

**Response:**
```json
{
  "data": {
    "id": "new_cuid",
    "title": "New Product Demo",
    "description": "Demonstration of new features",
    "isPublished": false,
    "createdAt": "2025-08-14T16:00:00Z",
    "updatedAt": "2025-08-14T16:00:00Z",
    "userId": "user123",
    "startUrl": null,
    "targetSelector": null,
    "steps": [],
    "brand": {
      "id": "new_brand_id",
      "demoId": "new_cuid",
      "primaryColor": "#3B82F6",
      "secondaryColor": "#1F2937",
      "accentColor": "#10B981",
      "textColor": "#374151",
      "backgroundColor": "#FFFFFF",
      "fontFamily": "Inter",
      "fontSize": "14px",
      "logoUrl": null,
      "logoWidth": 120,
      "logoHeight": 40,
      "tooltipBorderRadius": 8,
      "tooltipShadow": true
    }
  }
}
```

### Update Demo
Update an existing demo.

**Endpoint:** `PUT /api/demos/{demoId}`

**Request Body:**
```json
{
  "title": "Updated Demo Title",
  "description": "Updated description",
  "isPublished": true,
  "startUrl": "https://app.example.com/new-dashboard",
  "targetSelector": "#main-container"
}
```

**Response:**
```json
{
  "data": {
    "id": "cuid123",
    "title": "Updated Demo Title",
    "description": "Updated description",
    "isPublished": true,
    "updatedAt": "2025-08-14T16:30:00Z"
  }
}
```

### Delete Demo
Delete a demo permanently.

**Endpoint:** `DELETE /api/demos/{demoId}`

**Response:**
```json
{
  "message": "Demo deleted successfully"
}
```

## Steps API

### List Demo Steps
Get all steps for a specific demo.

**Endpoint:** `GET /api/demos/{demoId}/steps`

**Response:**
```json
{
  "data": [
    {
      "id": "step1",
      "demoId": "cuid123",
      "order": 1,
      "title": "Welcome Step",
      "content": "<p>Welcome to our product tour!</p>",
      "selector": "#welcome-section",
      "position": "BOTTOM",
      "isInteractive": false,
      "actionType": null,
      "actionValue": null,
      "autoAdvance": true,
      "advanceDelay": 3000,
      "createdAt": "2025-08-14T10:00:00Z",
      "updatedAt": "2025-08-14T10:00:00Z"
    }
  ]
}
```

### Create Step
Add a new step to a demo.

**Endpoint:** `POST /api/demos/{demoId}/steps`

**Request Body:**
```json
{
  "title": "New Step Title",
  "content": "<p>Step content with <strong>HTML</strong> formatting</p>",
  "selector": "#target-element",
  "position": "TOP",
  "isInteractive": true,
  "actionType": "CLICK",
  "actionValue": "button",
  "autoAdvance": false
}
```

**Response:**
```json
{
  "data": {
    "id": "new_step_id",
    "demoId": "cuid123",
    "order": 2,
    "title": "New Step Title",
    "content": "<p>Step content with <strong>HTML</strong> formatting</p>",
    "selector": "#target-element",
    "position": "TOP",
    "isInteractive": true,
    "actionType": "CLICK",
    "actionValue": "button",
    "autoAdvance": false,
    "advanceDelay": null,
    "createdAt": "2025-08-14T16:00:00Z",
    "updatedAt": "2025-08-14T16:00:00Z"
  }
}
```

### Update Step
Modify an existing step.

**Endpoint:** `PUT /api/demos/{demoId}/steps/{stepId}`

**Request Body:**
```json
{
  "title": "Updated Step Title",
  "content": "<p>Updated content</p>",
  "selector": "#new-target",
  "position": "RIGHT",
  "order": 1,
  "isInteractive": false,
  "autoAdvance": true,
  "advanceDelay": 5000
}
```

### Delete Step
Remove a step from a demo.

**Endpoint:** `DELETE /api/demos/{demoId}/steps/{stepId}`

**Response:**
```json
{
  "message": "Step deleted successfully"
}
```

## Analytics API

### Track Event
Record analytics events for demos.

**Endpoint:** `POST /api/analytics/track`

**Request Body:**
```json
{
  "demoId": "cuid123",
  "sessionId": "session_abc123",
  "eventType": "STEP_VIEW",
  "stepId": "step1",
  "data": {
    "custom_property": "value",
    "user_agent": "Mozilla/5.0..."
  },
  "duration": 2500
}
```

**Event Types:**
- `DEMO_START`: Demo playback started
- `DEMO_END`: Demo completed or ended
- `STEP_VIEW`: User viewed a specific step
- `STEP_COMPLETE`: User completed a step
- `INTERACTION`: User interacted with demo elements
- `EXIT`: User exited demo before completion

**Response:**
```json
{
  "data": {
    "id": "analytics_id",
    "demoId": "cuid123",
    "sessionId": "session_abc123",
    "eventType": "STEP_VIEW",
    "stepId": "step1",
    "data": {
      "custom_property": "value"
    },
    "userAgent": "Mozilla/5.0...",
    "ipAddress": "192.168.1.1",
    "referrer": "https://example.com/page",
    "timestamp": "2025-08-14T16:00:00Z",
    "duration": 2500
  }
}
```

### Get Demo Analytics
Retrieve analytics data for a specific demo.

**Endpoint:** `GET /api/analytics/{demoId}`

**Query Parameters:**
- `period` (string): Time period (`1d`, `7d`, `30d`) - default: `7d`

**Response:**
```json
{
  "data": {
    "totalViews": 150,
    "completions": 120,
    "completionRate": 80.0,
    "period": "7d",
    "dailyViews": {
      "2025-08-08": 15,
      "2025-08-09": 22,
      "2025-08-10": 18,
      "2025-08-11": 25,
      "2025-08-12": 20,
      "2025-08-13": 28,
      "2025-08-14": 22
    },
    "stepViews": {
      "step1": 150,
      "step2": 135,
      "step3": 125,
      "step4": 120
    }
  }
}
```

## Brand API

### Get Brand Settings
Retrieve branding settings for a demo.

**Endpoint:** `GET /api/brand/{demoId}`

**Response:**
```json
{
  "data": {
    "id": "brand_id",
    "demoId": "cuid123",
    "primaryColor": "#3B82F6",
    "secondaryColor": "#1F2937",
    "accentColor": "#10B981",
    "textColor": "#374151",
    "backgroundColor": "#FFFFFF",
    "fontFamily": "Inter",
    "fontSize": "14px",
    "logoUrl": "https://lh7-us.googleusercontent.com/K28QUNXjQe3-tdMOeI352MC9N-QHmfrLN_En20-lD-Qkboi91y5I9RTKi1U1UpA9vU5Zk3LwtM1iabfor04kiv7s2URspkQMhP_IjfsmcCjnUxbSLbNkx3Nxoq1SZ6qHP_BYs_zCrYGcCRACQ7hDURU",
    "logoWidth": 120,
    "logoHeight": 40,
    "tooltipBorderRadius": 8,
    "tooltipShadow": true,
    "createdAt": "2025-08-14T10:00:00Z",
    "updatedAt": "2025-08-14T15:30:00Z"
  }
}
```

### Update Brand Settings
Modify branding settings for a demo.

**Endpoint:** `PUT /api/brand/{demoId}`

**Request Body:**
```json
{
  "primaryColor": "#FF6B6B",
  "accentColor": "#4ECDC4",
  "fontFamily": "Roboto",
  "fontSize": "16px",
  "logoUrl": "https://lh7-us.googleusercontent.com/Lt6_Fcmg_XCq0v2Qao8nSzDEafuXZYzcUzGgllgtlrnuHOPj9yNFE9it1nlwwCZuDuinWL81QoUZcxrT9K-zo_wSSkOdKalphrV422mUhLrwH7xikkpo2E3-N3R4LjqHi9FqMeDrACvcBDuldzs5HwU",
  "logoWidth": 150,
  "logoHeight": 50,
  "tooltipBorderRadius": 12,
  "tooltipShadow": false
}
```

**Response:**
```json
{
  "data": {
    "id": "brand_id",
    "demoId": "cuid123",
    "primaryColor": "#FF6B6B",
    "accentColor": "#4ECDC4",
    "fontFamily": "Roboto",
    "fontSize": "16px",
    "logoUrl": "https://res.cloudinary.com/vistaprint/images/w_1024,h_577,c_scale/f_auto,q_auto/v1706105688/ideas-and-advice-prod/en-us/amazon-logo-16x9jpg/amazon-logo-16x9jpg.jpg?_i=AA",
    "logoWidth": 150,
    "logoHeight": 50,
    "tooltipBorderRadius": 12,
    "tooltipShadow": false,
    "updatedAt": "2025-08-14T16:30:00Z"
  }
}
```

## Embed API

### Get Embed Demo Data
Retrieve demo data for embedding (published demos only).

**Endpoint:** `GET /api/embed/{demoId}`

**Response:**
```json
{
  "data": {
    "id": "cuid123",
    "title": "Product Walkthrough",
    "steps": [
      {
        "id": "step1",
        "order": 1,
        "title": "Welcome",
        "content": "Welcome to our product tour!",
        "selector": "#welcome-section",
        "position": "BOTTOM",
        "autoAdvance": true,
        "advanceDelay": 3000
      }
    ],
    "brand": {
      "primaryColor": "#3B82F6",
      "fontFamily": "Inter",
      "logoUrl": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80"
    }
  }
}
```

### Get Embed Script
Generate JavaScript embed script for a demo.

**Endpoint:** `GET /api/embed/script/{demoId}`

**Query Parameters:**
- `width` (string): Embed width (default: `800`)
- `height` (string): Embed height (default: `600`)  
- `theme` (string): Theme (`light`, `dark`) (default: `light`)

**Response:**
JavaScript code that creates an embedded demo iframe.

## Error Handling

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

### Error Response Format
```json
{
  "error": {
    "code": "DEMO_NOT_FOUND",
    "message": "The requested demo could not be found",
    "details": {
      "demoId": "invalid_id",
      "suggestion": "Verify the demo ID and ensure the demo exists"
    }
  },
  "timestamp": "2025-08-14T16:00:00Z"
}
```

### Common Error Codes

| Code | Description |
|------|-------------|
| `DEMO_NOT_FOUND` | Demo does not exist or is inaccessible |
| `STEP_NOT_FOUND` | Step does not exist |
| `INVALID_REQUEST` | Request body validation failed |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Insufficient permissions |
| `RATE_LIMITED` | Too many requests |

## Rate Limiting

### Limits
- **General API**: 1000 requests per hour per user
- **Analytics Tracking**: 10000 requests per hour per demo
- **Embed Requests**: Unlimited for published demos

### Rate Limit Headers
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1692025200
```

### Rate Limit Exceeded Response
```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "Rate limit exceeded. Try again later.",
    "retryAfter": 3600
  }
}
```

## SDKs and Examples

### JavaScript/Node.js Example

```javascript
class SaaSDemoBuilderAPI {
  constructor(baseURL = 'https://your-domain.com/api') {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`API Error: ${error.message}`);
    }

    return response.json();
  }

  // Demos
  async getDemos() {
    return this.request('/demos');
  }

  async getDemo(demoId) {
    return this.request(`/demos/${demoId}`);
  }

  async createDemo(data) {
    return this.request('/demos', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateDemo(demoId, data) {
    return this.request(`/demos/${demoId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteDemo(demoId) {
    return this.request(`/demos/${demoId}`, {
      method: 'DELETE'
    });
  }

  // Steps
  async getSteps(demoId) {
    return this.request(`/demos/${demoId}/steps`);
  }

  async createStep(demoId, data) {
    return this.request(`/demos/${demoId}/steps`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateStep(demoId, stepId, data) {
    return this.request(`/demos/${demoId}/steps/${stepId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // Analytics
  async trackEvent(data) {
    return this.request('/analytics/track', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async getAnalytics(demoId, period = '7d') {
    return this.request(`/analytics/${demoId}?period=${period}`);
  }

  // Brand
  async getBrand(demoId) {
    return this.request(`/brand/${demoId}`);
  }

  async updateBrand(demoId, data) {
    return this.request(`/brand/${demoId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }
}

// Usage example
const api = new SaaSDemoBuilderAPI();

// Create a new demo
const newDemo = await api.createDemo({
  title: 'My New Demo',
  description: 'A great product demonstration',
  userId: 'user123'
});

// Add steps to the demo
await api.createStep(newDemo.data.id, {
  title: 'Welcome Step',
  content: 'Welcome to our product!',
  selector: '#welcome',
  position: 'BOTTOM'
});

// Track analytics
await api.trackEvent({
  demoId: newDemo.data.id,
  sessionId: 'session_123',
  eventType: 'DEMO_START'
});
```

### Python Example

```python
import requests
import json

class SaaSDemoBuilderAPI:
    def __init__(self, base_url='https://your-domain.com/api'):
        self.base_url = base_url
        self.session = requests.Session()
    
    def request(self, endpoint, method='GET', data=None):
        url = f"{self.base_url}{endpoint}"
        
        headers = {'Content-Type': 'application/json'}
        
        response = self.session.request(
            method=method,
            url=url,
            headers=headers,
            json=data
        )
        
        if not response.ok:
            raise Exception(f"API Error: {response.text}")
        
        return response.json()
    
    # Demos
    def get_demos(self):
        return self.request('/demos')
    
    def create_demo(self, title, description, user_id):
        return self.request('/demos', 'POST', {
            'title': title,
            'description': description,
            'userId': user_id
        })
    
    # Analytics
    def track_event(self, demo_id, session_id, event_type, **kwargs):
        data = {
            'demoId': demo_id,
            'sessionId': session_id,
            'eventType': event_type,
            **kwargs
        }
        return self.request('/analytics/track', 'POST', data)

# Usage
api = SaaSDemoBuilderAPI()
demos = api.get_demos()
print(f"Found {len(demos['data'])} demos")
```

---

This API documentation covers all the main endpoints and functionality of the SaaS Demo Builder. For additional support or questions about the API, please contact the development team or check the GitHub repository for updates.
