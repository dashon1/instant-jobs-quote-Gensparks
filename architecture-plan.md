# SaaS Demo Builder - Architecture Plan

## High-Level Architecture

### Technology Stack
- **Frontend**: Next.js 13+ with TypeScript, TailwindCSS
- **Backend**: Next.js API routes with PostgreSQL
- **Database**: PostgreSQL with Prisma ORM
- **UI Libraries**: React Beautiful DnD, Recharts, React Hook Form
- **Deployment**: Docker-ready with compose setup

### Folder Structure
```
saas-demo-builder/
├── components/
│   ├── builder/          # Demo builder interface
│   ├── sample-saas/      # Mock SaaS environment  
│   ├── analytics/        # Analytics components
│   ├── embed/           # Embed player components
│   └── common/          # Shared UI components
├── pages/
│   ├── api/             # Backend API routes
│   ├── builder/         # Demo builder pages
│   ├── sample/          # Sample SaaS demos
│   ├── analytics/       # Analytics dashboard
│   └── embed/           # Embed preview pages
├── lib/
│   ├── prisma.ts        # Database client
│   ├── embed-utils.ts   # Embed code generation
│   └── analytics.ts     # Analytics utilities
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Sample data seeding
└── public/
    ├── embed-player.js  # Standalone embed script
    └── sample-data/     # Mock SaaS data
```

### Database Schema

#### Core Models
1. **User** - Demo creators/customers
2. **Demo** - Individual demo configurations
3. **Step** - Tour steps with content & positioning
4. **Brand** - Customization settings per demo
5. **Analytics** - Interaction tracking data

#### Key Relationships
- User → Demo (1:many)
- Demo → Step (1:many) 
- Demo → Brand (1:1)
- Demo → Analytics (1:many)

### Core Features Implementation

#### 1. Demo Builder Interface
- **Canvas Component**: Main editing area with drag-drop
- **Step Editor**: Form for tooltip content, positioning
- **Template Library**: Pre-built demo flows
- **Live Preview**: Real-time demo playback

#### 2. Sample SaaS Environment  
- **Mock Dashboard**: Realistic project management UI
- **Interactive Elements**: Clickable buttons, forms
- **Multiple Scenarios**: Onboarding, feature tours, workflows
- **Sample Data**: Realistic projects, users, metrics

#### 3. Embedding System
- **iframe Generator**: Customizable embed codes
- **JavaScript Widget**: Lightweight player script  
- **Responsive Options**: Multiple size presets
- **Preview Mode**: Test before embedding

#### 4. Analytics Dashboard
- **Interaction Tracking**: Step completion, clicks, time spent
- **Engagement Metrics**: Bounce rates, completion rates
- **Visual Charts**: Recharts-based analytics
- **Export Options**: CSV/JSON data export

#### 5. Branding & Customization
- **Color Schemes**: Brand color customization
- **Logo Upload**: Custom branding assets
- **Typography**: Font selection and sizing
- **Layout Options**: Different embed layouts

### API Endpoints

#### Demo Management
- `GET/POST /api/demos` - List/create demos
- `GET/PUT/DELETE /api/demos/[id]` - Demo CRUD
- `GET/POST /api/demos/[id]/steps` - Step management

#### Analytics
- `POST /api/analytics/track` - Track interactions
- `GET /api/analytics/[demoId]` - Get demo analytics
- `GET /api/analytics/export/[demoId]` - Export data

#### Embedding
- `GET /api/embed/[demoId]` - Get embed player
- `GET /api/embed/script/[demoId]` - JavaScript widget
- `POST /api/embed/preview` - Preview demo

### Security & Performance
- **Authentication**: NextAuth.js for user management
- **Rate Limiting**: API route protection
- **Caching**: Redis for embed scripts and analytics
- **CDN Ready**: Optimized static assets

### Mobile Responsiveness
- **Responsive Canvas**: Touch-friendly builder
- **Mobile Previews**: Test demos on mobile
- **Adaptive Embeds**: Auto-sizing for different screens

## Implementation Phases

### Phase 1: Core Infrastructure
- Project setup with Next.js + TypeScript
- Database setup with Prisma + PostgreSQL
- Basic authentication and user management

### Phase 2: Demo Builder
- Visual editor with drag-drop functionality
- Step creation and management
- Template library implementation

### Phase 3: Sample SaaS Environment
- Mock dashboard and UI components
- Interactive demo scenarios
- Sample data generation

### Phase 4: Embedding System
- Embed code generation
- JavaScript widget development  
- Preview and testing tools

### Phase 5: Analytics & Branding
- Analytics tracking implementation
- Dashboard with charts and metrics
- Branding customization options

### Phase 6: Documentation & Polish
- User guides and help sections
- API documentation
- Performance optimization
