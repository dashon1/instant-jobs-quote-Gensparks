
'use client'

import Header from '../../components/common/Header'
import Link from 'next/link'

const documentationSections = [
  {
    title: 'Getting Started',
    description: 'Learn the basics of creating and managing interactive demos',
    icon: '🚀',
    items: [
      { title: 'Quick Start Guide', href: '#quick-start', description: 'Get up and running in 5 minutes' },
      { title: 'Creating Your First Demo', href: '#first-demo', description: 'Step-by-step tutorial' },
      { title: 'Dashboard Overview', href: '#dashboard', description: 'Navigate the main interface' },
      { title: 'Best Practices', href: '#best-practices', description: 'Tips for effective demos' }
    ]
  },
  {
    title: 'Demo Builder',
    description: 'Master the visual editor for creating engaging demos',
    icon: '🛠️',
    items: [
      { title: 'Builder Interface', href: '#builder-interface', description: 'Understand the editing environment' },
      { title: 'Creating Steps', href: '#creating-steps', description: 'Add and configure demo steps' },
      { title: 'Interactive Elements', href: '#interactive-elements', description: 'Make demos engaging' },
      { title: 'Preview & Testing', href: '#preview-testing', description: 'Test before publishing' }
    ]
  },
  {
    title: 'Embedding Demos',
    description: 'Add your demos to websites and applications',
    icon: '🔗',
    items: [
      { title: 'Embed Options', href: '#embed-options', description: 'HTML, JavaScript, and WordPress' },
      { title: 'Configuration', href: '#embed-configuration', description: 'Customize size and behavior' },
      { title: 'Integration Examples', href: '#integration-examples', description: 'Real-world implementations' },
      { title: 'Troubleshooting', href: '#embed-troubleshooting', description: 'Common issues and solutions' }
    ]
  },
  {
    title: 'Analytics & Insights',
    description: 'Track performance and optimize your demos',
    icon: '📊',
    items: [
      { title: 'Analytics Dashboard', href: '#analytics-dashboard', description: 'View key metrics and trends' },
      { title: 'Performance Metrics', href: '#performance-metrics', description: 'Understand user engagement' },
      { title: 'Optimization Tips', href: '#optimization-tips', description: 'Improve demo effectiveness' },
      { title: 'Data Export', href: '#data-export', description: 'Export data for analysis' }
    ]
  },
  {
    title: 'Branding & Customization',
    description: 'Make demos match your brand identity',
    icon: '🎨',
    items: [
      { title: 'Brand Settings', href: '#brand-settings', description: 'Colors, fonts, and logos' },
      { title: 'Custom Styling', href: '#custom-styling', description: 'Advanced appearance options' },
      { title: 'Logo Integration', href: '#logo-integration', description: 'Add your company branding' },
      { title: 'Theme Options', href: '#theme-options', description: 'Light and dark themes' }
    ]
  },
  {
    title: 'API Reference',
    description: 'Programmatic access to demo functionality',
    icon: '⚡',
    items: [
      { title: 'API Overview', href: '#api-overview', description: 'REST API introduction' },
      { title: 'Authentication', href: '#api-auth', description: 'Secure API access' },
      { title: 'Endpoints', href: '#api-endpoints', description: 'Complete endpoint reference' },
      { title: 'SDKs & Examples', href: '#api-examples', description: 'Code examples and libraries' }
    ]
  }
]

const quickActions = [
  { title: 'Create Your First Demo', href: '/', icon: '➕', color: 'blue' },
  { title: 'View Sample Scenarios', href: '/sample', icon: '👀', color: 'green' },
  { title: 'Generate Embed Code', href: '/embed', icon: '🔗', color: 'purple' },
  { title: 'Check Analytics', href: '/analytics', icon: '📈', color: 'yellow' }
]

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Documentation</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about creating, embedding, and optimizing interactive product demos
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              href={action.href}
              className={`p-4 rounded-lg border-2 border-transparent hover:border-${action.color}-200 bg-white shadow-sm hover:shadow-md transition-all`}
            >
              <div className="text-2xl mb-2">{action.icon}</div>
              <h3 className={`font-semibold text-${action.color}-600`}>{action.title}</h3>
            </Link>
          ))}
        </div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {documentationSections.map((section, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-3">{section.icon}</span>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  <p className="text-gray-600 text-sm">{section.description}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Content Sections */}
        <div className="mt-16 space-y-16">
          
          {/* Quick Start Section */}
          <section id="quick-start" className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Start Guide</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-lg">1</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Create Your Demo</h3>
                <p className="text-gray-600 text-sm">Click "Create Demo" on the dashboard and enter a title and description for your interactive demo.</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-lg">2</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Add Steps</h3>
                <p className="text-gray-600 text-sm">Use the builder interface to add steps, target elements, and write compelling tooltip content.</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-600 font-bold text-lg">3</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Embed & Share</h3>
                <p className="text-gray-600 text-sm">Generate embed code and add your interactive demo to your website or application.</p>
              </div>
            </div>
          </section>

          {/* Best Practices Section */}
          <section id="best-practices" className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Best Practices</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">✅ Do This</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Keep demos concise (3-7 steps)
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Use clear, action-oriented language
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Test on mobile devices
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Focus on key value propositions
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Include clear calls-to-action
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">❌ Avoid This</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Making demos too long (10+ steps)
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Using technical jargon
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Ignoring mobile optimization
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Overwhelming users with information
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Forgetting to test before publishing
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Support Section */}
          <section className="bg-blue-50 rounded-xl border border-blue-200 p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Need More Help?</h2>
            <p className="text-blue-800 mb-6">
              Can't find what you're looking for? We're here to help you get the most out of your demo builder.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="mailto:support@example.com" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                <div className="text-blue-600 text-xl mb-2">📧</div>
                <h3 className="font-semibold text-gray-900 mb-1">Email Support</h3>
                <p className="text-gray-600 text-sm">Get help via email</p>
              </a>
              
              <a href="#" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                <div className="text-blue-600 text-xl mb-2">💬</div>
                <h3 className="font-semibold text-gray-900 mb-1">Community</h3>
                <p className="text-gray-600 text-sm">Join the discussion</p>
              </a>
              
              <a href="#" className="bg-white p-4 rounded-lg hover:shadow-md transition-shadow">
                <div className="text-blue-600 text-xl mb-2">🎥</div>
                <h3 className="font-semibold text-gray-900 mb-1">Video Tutorials</h3>
                <p className="text-gray-600 text-sm">Watch step-by-step guides</p>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
