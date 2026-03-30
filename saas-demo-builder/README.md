
# SaaS Demo Builder

A comprehensive web application for creating embeddable, interactive product demos for SaaS websites. Build engaging guided tours, track analytics, and customize branding to showcase your product features effectively.

![SaaS Demo Builder](https://lh7-rt.googleusercontent.com/docsz/AD_4nXfrIrawR0D-lYeVtCfxJHEzLj8lo9SmEH_klPKBgyZtRx53EoD_2kPI9Bwb5tsUhKQddtVMiL9cRuW8R0eGdo4NXe8aL8XNm-VZcZvge1vargFVaLb4Fm79rhUlYDFPj1z4FA8mn6iWLEiQMIux7atXb-rj?key=KBnTVDoSYaRRJ7lM6--aOg)

## 🚀 Features

### Core Functionality
- **Visual Demo Builder**: Drag-and-drop interface to create step-by-step guided tours
- **Interactive Elements**: Add tooltips, highlights, hotspots, and interactive components
- **Template Library**: Pre-built templates for common SaaS workflows
- **Live Preview**: Test your demos in real-time before publishing

### Sample SaaS Environment
- **Mock Dashboard**: Realistic project management interface for demo purposes
- **Multiple Scenarios**: Dashboard overview, project creation, team collaboration, analytics
- **Interactive Elements**: Clickable buttons, forms, and navigation components
- **Realistic Sample Data**: Projects, users, metrics, and activities

### Embedding & Distribution
- **Multiple Embed Options**: HTML iframe, JavaScript widget, WordPress shortcode
- **Responsive Design**: Automatically adapts to different screen sizes
- **Custom Sizing**: Configure dimensions and layout options
- **Theme Support**: Light and dark theme options

### Analytics & Insights
- **Comprehensive Tracking**: View counts, completion rates, step performance
- **Visual Charts**: Daily trends, step-by-step analytics, user engagement
- **Performance Insights**: AI-generated recommendations and benchmarks
- **Data Export**: CSV export for further analysis

### Branding & Customization
- **Brand Colors**: Customize primary, accent, and text colors
- **Typography**: Choose from popular web fonts and sizes
- **Logo Integration**: Upload and position your company logo
- **Layout Options**: Border radius, shadows, and styling preferences

## 🛠 Tech Stack

- **Frontend**: Next.js 13+ with TypeScript, TailwindCSS
- **Backend**: Next.js API routes
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: Prisma
- **UI Components**: Custom components with React Hook Form
- **Charts**: Custom chart components with responsive design

## 📋 Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager
- Git for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/saas-demo-builder.git
cd saas-demo-builder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="your-super-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# App Configuration  
APP_NAME="SaaS Demo Builder"
APP_URL="http://localhost:3000"
```

### 4. Initialize Database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Seed Sample Data (Optional)

```bash
npx prisma db seed
```

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### Creating Your First Demo

1. **Navigate to Dashboard**: Visit the main dashboard to see all your demos
2. **Create New Demo**: Click "Create Demo" and enter a title and description
3. **Open Builder**: Click on your demo to open the visual builder interface
4. **Add Steps**: Use the left sidebar to add and manage demo steps
5. **Configure Steps**: Select elements on the canvas and customize tooltips
6. **Preview Demo**: Use the preview mode to test your demo flow
7. **Publish Demo**: Mark your demo as published when ready

### Embedding Your Demo

1. **Go to Embed Generator**: Navigate to the Embed section
2. **Select Demo**: Choose the demo you want to embed
3. **Configure Settings**: Adjust dimensions, theme, and behavior options
4. **Copy Code**: Choose your preferred embed method (HTML, JavaScript, or WordPress)
5. **Add to Website**: Paste the code into your website where you want the demo

### Tracking Performance

1. **View Analytics**: Go to Analytics section to see all demo performance
2. **Detailed Insights**: Click on specific demos for detailed analytics
3. **Export Data**: Download analytics data as CSV for further analysis
4. **Optimize Demos**: Use insights to improve demo completion rates

### Customizing Branding

1. **Brand Settings**: Access branding options from the demo builder
2. **Colors**: Customize primary, secondary, and accent colors
3. **Typography**: Choose fonts and sizing options
4. **Logo**: Upload your company logo with size customization
5. **Preview**: See changes in real-time with the live preview

## 🎯 Demo Scenarios

The application includes several pre-built demo scenarios:

- **Dashboard Overview**: Showcase key metrics and navigation
- **Project Creation**: Walk through creating a new project
- **Team Collaboration**: Demonstrate team features and communication
- **Analytics & Reporting**: Show reporting and data visualization features

## 🔧 Configuration

### Database Configuration

**Development (SQLite)**:
```env
DATABASE_URL="file:./dev.db"
```

**Production (PostgreSQL)**:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/saas_demo_builder"
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `file:./dev.db` |
| `NEXTAUTH_SECRET` | Secret key for authentication | Required |
| `NEXTAUTH_URL` | Application base URL | `http://localhost:3000` |
| `APP_NAME` | Application display name | `SaaS Demo Builder` |
| `APP_URL` | Public application URL | `http://localhost:3000` |

## 🏗 Project Structure

```
saas-demo-builder/
├── src/
│   ├── app/                    # Next.js 13 app directory
│   │   ├── api/               # API routes
│   │   ├── analytics/         # Analytics pages
│   │   ├── brand/             # Branding pages
│   │   ├── builder/           # Demo builder pages
│   │   ├── embed/             # Embed pages
│   │   └── sample/            # Sample demo scenarios
│   ├── components/
│   │   ├── analytics/         # Analytics components
│   │   ├── brand/             # Branding components
│   │   ├── builder/           # Demo builder components
│   │   ├── common/            # Shared components
│   │   ├── embed/             # Embed components
│   │   └── sample-saas/       # Sample SaaS components
│   ├── context/               # React context providers
│   ├── lib/                   # Utility functions and hooks
│   └── prisma/                # Database schema and migrations
├── public/                    # Static assets
├── docs/                      # Documentation files
└── package.json               # Dependencies and scripts
```

## 🚀 Deployment

### Vercel Deployment

1. **Push to GitHub**: Ensure your code is in a GitHub repository
2. **Import to Vercel**: Connect your repository to Vercel
3. **Configure Environment**: Set up environment variables in Vercel dashboard
4. **Database**: Set up PostgreSQL database (recommend Neon or PlanetScale)
5. **Deploy**: Vercel will automatically deploy your application

### Docker Deployment

```bash
# Build the image
docker build -t saas-demo-builder .

# Run the container
docker run -p 3000:3000 saas-demo-builder
```

### Environment Setup for Production

```env
# Production environment variables
DATABASE_URL="postgresql://user:password@host:5432/database"
NEXTAUTH_SECRET="your-production-secret-key"
NEXTAUTH_URL="https://your-domain.com"
APP_URL="https://your-domain.com"
```

## 📊 Analytics & Tracking

The application tracks various metrics automatically:

- **Demo Views**: Total number of times demos are viewed
- **Completion Rates**: Percentage of users who complete demos
- **Step Performance**: Drop-off rates at each demo step
- **User Engagement**: Time spent, interactions, and behavior patterns
- **Traffic Sources**: Referrer data and traffic analysis

## 🎨 Customization

### Theming

The application supports extensive theming options:

- **Color Schemes**: Primary, secondary, accent, text, and background colors
- **Typography**: Font family, size, and weight customization  
- **Layout**: Border radius, shadows, spacing, and sizing options
- **Branding**: Logo integration with customizable positioning and sizing

### Custom Components

You can extend the application with custom components:

```tsx
// Example custom step component
interface CustomStepProps {
  step: Step;
  onNext: () => void;
}

export const CustomStep: React.FC<CustomStepProps> = ({ step, onNext }) => {
  // Your custom step logic here
  return (
    <div className="custom-step">
      {/* Custom step content */}
    </div>
  );
};
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the [docs](docs/) folder for detailed guides
- **Issues**: Report bugs or request features via GitHub Issues
- **Discussions**: Join the community discussions for questions and ideas

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database with [Prisma](https://prisma.io/)
- Icons from [Heroicons](https://heroicons.com/)

---

**Happy Demo Building!** 🚀
