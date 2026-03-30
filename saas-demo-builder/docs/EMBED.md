
# Embedding Guide - SaaS Demo Builder

This comprehensive guide covers everything you need to know about embedding your interactive demos into websites, applications, and other platforms.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Embed Methods](#embed-methods)
3. [Configuration Options](#configuration-options)
4. [Integration Examples](#integration-examples)
5. [Customization](#customization)
6. [Performance Optimization](#performance-optimization)
7. [Security Considerations](#security-considerations)
8. [Troubleshooting](#troubleshooting)

## Quick Start

### 5-Minute Embed Setup

1. **Publish Your Demo**: Ensure your demo is marked as "Published" in the builder
2. **Generate Embed Code**: Go to Embed Generator and select your demo
3. **Configure Settings**: Adjust dimensions, theme, and behavior options
4. **Copy Code**: Choose your preferred embed method and copy the code
5. **Add to Website**: Paste the code where you want the demo to appear

### Basic HTML Embed Example

```html
<iframe
  src="https://your-demo-builder.com/embed/demo-id"
  width="800"
  height="600"
  frameBorder="0"
  style="border: none; border-radius: 8px;"
  title="Interactive Product Demo"
></iframe>
```

## Embed Methods

### 1. HTML iframe (Recommended)

**Best For**: Most websites, blogs, documentation sites
**Pros**: Universal compatibility, secure, easy to implement
**Cons**: Fixed sizing, limited customization

#### Basic Implementation
```html
<iframe
  src="https://your-domain.com/embed/YOUR_DEMO_ID"
  width="800"
  height="600"
  frameBorder="0"
  style="border: none;"
  title="Your Demo Title"
></iframe>
```

#### Responsive iframe
```html
<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
  <iframe
    src="https://your-domain.com/embed/YOUR_DEMO_ID"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    frameBorder="0"
    title="Responsive Demo"
  ></iframe>
</div>
```

#### Advanced iframe with Parameters
```html
<iframe
  src="https://your-domain.com/embed/YOUR_DEMO_ID?theme=dark&autoStart=true&showControls=false"
  width="100%"
  height="500"
  frameBorder="0"
  style="
    border: none;
    border-radius: 12px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
    max-width: 1200px;
    margin: 0 auto;
    display: block;
  "
  title="Advanced Demo Embed"
></iframe>
```

### 2. JavaScript Widget

**Best For**: Dynamic websites, single-page applications, responsive designs
**Pros**: Fully responsive, programmatic control, event handling
**Cons**: Requires JavaScript, slightly more complex setup

#### Basic JavaScript Embed
```html
<div id="demo-container"></div>
<script src="https://your-domain.com/api/embed/script/YOUR_DEMO_ID"></script>
```

#### Advanced JavaScript with Options
```html
<div id="custom-demo-container"></div>
<script>
  window.SaaSDemoBuilder = {
    demoId: 'YOUR_DEMO_ID',
    container: '#custom-demo-container',
    width: '100%',
    height: '600px',
    theme: 'light',
    autoStart: false,
    onLoad: function() {
      console.log('Demo loaded successfully');
    },
    onComplete: function() {
      console.log('Demo completed');
      // Track conversion, show CTA, etc.
    }
  };
</script>
<script src="https://your-domain.com/api/embed/widget.js"></script>
```

#### Programmatic Control
```javascript
// Wait for demo to load
window.addEventListener('demoReady', function() {
  const demo = window.SaaSDemoBuilder.getInstance('YOUR_DEMO_ID');
  
  // Control demo programmatically
  demo.start();          // Start the demo
  demo.pause();          // Pause at current step
  demo.resume();         // Resume from pause
  demo.next();           // Go to next step
  demo.previous();       // Go to previous step
  demo.goToStep(3);      // Jump to specific step
  demo.reset();          // Reset to beginning
  
  // Listen for events
  demo.on('stepChange', function(stepNumber) {
    console.log('Now on step:', stepNumber);
  });
  
  demo.on('complete', function() {
    console.log('Demo completed');
  });
});
```

### 3. WordPress Shortcode

**Best For**: WordPress websites, blogs, membership sites
**Pros**: WordPress-native, easy for content creators
**Cons**: Requires plugin installation, WordPress-specific

#### Plugin Installation
1. Download the SaaS Demo Builder WordPress plugin
2. Upload to `/wp-content/plugins/` directory
3. Activate the plugin in WordPress admin
4. Configure your domain and API settings

#### Basic Shortcode Usage
```wordpress
[saas-demo id="YOUR_DEMO_ID"]
```

#### Advanced Shortcode with Options
```wordpress
[saas-demo 
  id="YOUR_DEMO_ID" 
  width="800" 
  height="600" 
  theme="light"
  auto_start="false"
  border_radius="8"
  shadow="true"
]
```

#### Gutenberg Block
The plugin also provides a Gutenberg block for visual editing:
1. Add a new block and search for "SaaS Demo"
2. Select your demo from the dropdown
3. Configure display options in the sidebar
4. Preview and publish

## Configuration Options

### URL Parameters

All embed methods support URL parameters for customization:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `theme` | string | `light` | Theme: `light`, `dark`, or `auto` |
| `autoStart` | boolean | `false` | Start demo automatically |
| `showControls` | boolean | `true` | Show demo navigation controls |
| `loop` | boolean | `false` | Restart demo after completion |
| `muted` | boolean | `false` | Start with audio muted |
| `language` | string | `en` | Demo language (if multilingual) |
| `variant` | string | `default` | Demo variant for A/B testing |

#### Example with Parameters
```html
https://your-domain.com/embed/YOUR_DEMO_ID?theme=dark&autoStart=true&showControls=false&loop=true
```

### Sizing Options

#### Fixed Dimensions
```html
<iframe width="800" height="600" ...></iframe>
```

#### Percentage-Based Sizing
```html
<iframe width="100%" height="500" ...></iframe>
```

#### Aspect Ratio Maintenance
```css
.demo-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;
}

.demo-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

#### Responsive Breakpoints
```css
.demo-embed {
  width: 100%;
  height: 600px;
}

@media (max-width: 768px) {
  .demo-embed {
    height: 400px;
  }
}

@media (max-width: 480px) {
  .demo-embed {
    height: 300px;
  }
}
```

## Integration Examples

### Landing Pages

#### Hero Section Integration
```html
<section class="hero">
  <div class="container">
    <div class="row">
      <div class="col-md-6">
        <h1>Revolutionize Your Workflow</h1>
        <p>See how our platform can transform your team's productivity in just 3 minutes.</p>
        <button class="cta-button" onclick="startDemo()">Start Interactive Demo</button>
      </div>
      <div class="col-md-6">
        <div id="hero-demo-container" style="display: none;">
          <iframe id="demo-iframe" width="100%" height="400" frameBorder="0"></iframe>
        </div>
      </div>
    </div>
  </div>
</section>

<script>
function startDemo() {
  const container = document.getElementById('hero-demo-container');
  const iframe = document.getElementById('demo-iframe');
  
  iframe.src = 'https://your-domain.com/embed/YOUR_DEMO_ID?autoStart=true';
  container.style.display = 'block';
  
  // Optional: Track demo starts
  analytics.track('Demo Started', {
    location: 'hero-section',
    demo_id: 'YOUR_DEMO_ID'
  });
}
</script>
```

#### Feature Comparison Section
```html
<section class="features">
  <div class="container">
    <h2>See The Difference</h2>
    <div class="comparison-tabs">
      <button onclick="showDemo('before')" class="tab-button active">Before</button>
      <button onclick="showDemo('after')" class="tab-button">After</button>
    </div>
    
    <div class="demo-container">
      <div id="before-demo" class="demo-tab active">
        <iframe src="https://your-domain.com/embed/before-demo-id" width="100%" height="500"></iframe>
      </div>
      <div id="after-demo" class="demo-tab">
        <iframe src="https://your-domain.com/embed/after-demo-id" width="100%" height="500"></iframe>
      </div>
    </div>
  </div>
</section>
```

### Documentation Sites

#### Inline Tutorial Integration
```markdown
# Getting Started with Projects

Creating your first project is simple and intuitive. Follow this interactive guide:

<div class="tutorial-demo">
  <iframe 
    src="https://your-domain.com/embed/project-creation-demo"
    width="100%" 
    height="500"
    frameBorder="0"
    style="border: 1px solid #e1e5e9; border-radius: 8px; margin: 20px 0;"
  ></iframe>
</div>

## Next Steps

After completing the demo above, you can:
- Invite team members to collaborate
- Set up project templates
- Configure automated workflows
```

#### Multi-Step Documentation
```html
<!-- Step 1 Documentation -->
<h3>Step 1: Initial Setup</h3>
<p>Configure your basic settings...</p>

<div class="demo-section">
  <h4>Interactive Demo: Basic Setup</h4>
  <iframe src="https://your-domain.com/embed/setup-demo" width="100%" height="400"></iframe>
</div>

<!-- Step 2 Documentation -->
<h3>Step 2: Advanced Configuration</h3>
<p>Customize advanced features...</p>

<div class="demo-section">
  <h4>Interactive Demo: Advanced Features</h4>
  <iframe src="https://your-domain.com/embed/advanced-demo" width="100%" height="450"></iframe>
</div>
```

### Email Marketing

#### Email-Safe Demo Preview
```html
<!-- Email template with demo preview -->
<table width="600" cellpadding="0" cellspacing="0">
  <tr>
    <td>
      <h2>New Feature Alert: Advanced Analytics</h2>
      <p>We've just released powerful new analytics capabilities. See them in action:</p>
      
      <!-- Demo preview image that links to actual demo -->
      <a href="https://your-domain.com/embed/analytics-demo?utm_source=email&utm_campaign=feature_launch">
        <img 
          src="https://i.ytimg.com/vi/cLKh2UnkXfM/maxresdefault.jpg" 
          alt="Interactive Demo Preview"
          width="560" 
          height="315"
          style="border: 1px solid #ddd; border-radius: 8px;"
        />
      </a>
      
      <p style="text-align: center; margin-top: 10px;">
        <a href="https://your-domain.com/embed/analytics-demo" style="color: #0066cc;">
          ▶ Click to Start Interactive Demo
        </a>
      </p>
    </td>
  </tr>
</table>
```

### Social Media Integration

#### Twitter/X Embed
```html
<!-- Create a landing page for social sharing -->
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Product Demo - See It In Action</title>
  <meta name="description" content="Interactive product demo showing key features in 2 minutes">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Interactive Product Demo">
  <meta name="twitter:description" content="See our product in action with this 2-minute interactive demo">
  <meta name="twitter:image" content="https://cdn.sanity.io/images/tkl0o0xu/production/161a2d167ab3b59c174ab337ecc32919cfef9808-1230x1418.png">
  
  <!-- Open Graph -->
  <meta property="og:title" content="Interactive Product Demo">
  <meta property="og:description" content="Experience our product with this interactive demo">
  <meta property="og:image" content="https://your-domain.com/demo-previews/og-preview.png">
  <meta property="og:url" content="https://your-domain.com/demo/social-share">
</head>
<body>
  <div class="social-demo-container">
    <h1>Experience Our Product</h1>
    <iframe 
      src="https://your-domain.com/embed/YOUR_DEMO_ID?autoStart=true&source=social"
      width="100%" 
      height="600"
      frameBorder="0"
    ></iframe>
  </div>
</body>
</html>
```

## Customization

### CSS Customization

#### Custom Styling for iframe
```css
.demo-embed {
  width: 100%;
  max-width: 1200px;
  height: 600px;
  border: none;
  border-radius: 12px;
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  margin: 2rem auto;
  display: block;
  background: #f9fafb;
}

/* Loading state */
.demo-embed::before {
  content: 'Loading demo...';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #6b7280;
  font-family: system-ui, sans-serif;
}

/* Responsive behavior */
@media (max-width: 768px) {
  .demo-embed {
    height: 400px;
    border-radius: 8px;
    margin: 1rem;
  }
}
```

#### Demo Container Layouts
```css
/* Centered demo with description */
.demo-section {
  max-width: 1000px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.demo-header {
  text-align: center;
  margin-bottom: 2rem;
}

.demo-header h3 {
  font-size: 1.75rem;
  color: #111827;
  margin-bottom: 0.5rem;
}

.demo-header p {
  font-size: 1.125rem;
  color: #6b7280;
}

/* Side-by-side demo and content */
.demo-with-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

.demo-content {
  padding: 1rem;
}

@media (max-width: 968px) {
  .demo-with-content {
    grid-template-columns: 1fr;
  }
}
```

### JavaScript Event Handling

#### Demo Lifecycle Events
```javascript
// Listen for demo events (requires JavaScript widget)
window.addEventListener('message', function(event) {
  if (event.origin !== 'https://your-domain.com') return;
  
  switch (event.data.type) {
    case 'demo_loaded':
      console.log('Demo loaded:', event.data.demoId);
      // Hide loading spinner, show demo controls, etc.
      break;
      
    case 'demo_started':
      console.log('Demo started');
      // Track analytics, pause other media, etc.
      break;
      
    case 'demo_completed':
      console.log('Demo completed');
      // Show CTA, track conversion, send to next step
      showCallToAction();
      break;
      
    case 'demo_exited':
      console.log('Demo exited at step:', event.data.step);
      // Track where users drop off
      break;
  }
});

function showCallToAction() {
  // Show relevant CTA after demo completion
  const cta = document.getElementById('demo-cta');
  cta.style.display = 'block';
  cta.innerHTML = `
    <h3>Ready to get started?</h3>
    <button class="cta-button">Start Free Trial</button>
  `;
}
```

#### A/B Testing Integration
```javascript
// A/B test different demo versions
function loadDemoVariant() {
  const userId = getUserId(); // Your user ID function
  const variant = userId % 2 === 0 ? 'variant-a' : 'variant-b';
  
  const iframe = document.getElementById('demo-iframe');
  iframe.src = `https://your-domain.com/embed/YOUR_DEMO_ID?variant=${variant}`;
  
  // Track which variant was shown
  analytics.track('Demo Variant Shown', {
    demo_id: 'YOUR_DEMO_ID',
    variant: variant,
    user_id: userId
  });
}
```

## Performance Optimization

### Lazy Loading

#### Intersection Observer Implementation
```javascript
// Lazy load demo when it comes into view
const demoObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const container = entry.target;
      const demoId = container.dataset.demoId;
      
      // Create and load iframe
      const iframe = document.createElement('iframe');
      iframe.src = `https://your-domain.com/embed/${demoId}`;
      iframe.width = '100%';
      iframe.height = '500';
      iframe.frameBorder = '0';
      
      container.appendChild(iframe);
      observer.unobserve(container);
    }
  });
}, {
  rootMargin: '50px' // Start loading 50px before coming into view
});

// Observe all demo containers
document.querySelectorAll('.lazy-demo').forEach(container => {
  demoObserver.observe(container);
});
```

#### HTML Setup for Lazy Loading
```html
<!-- Placeholder for lazy-loaded demo -->
<div class="lazy-demo" data-demo-id="YOUR_DEMO_ID">
  <div class="demo-placeholder">
    <img src="/demo-thumbnail.jpg" alt="Demo Preview">
    <button class="play-button">▶ Start Demo</button>
  </div>
</div>

<style>
.demo-placeholder {
  position: relative;
  background: #f3f4f6;
  border-radius: 8px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.play-button {
  position: absolute;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.2rem;
  cursor: pointer;
}
</style>
```

### Preloading Strategies

#### DNS Prefetch
```html
<head>
  <!-- Preload DNS lookup for demo domain -->
  <link rel="dns-prefetch" href="//your-domain.com">
  <link rel="preconnect" href="https://your-domain.com">
</head>
```

#### Resource Preloading
```html
<!-- Preload critical demo resources -->
<link rel="preload" href="https://your-domain.com/api/embed/YOUR_DEMO_ID" as="fetch" crossorigin>
<link rel="preload" href="https://your-domain.com/fonts/demo-font.woff2" as="font" type="font/woff2" crossorigin>
```

## Security Considerations

### Content Security Policy (CSP)

#### Basic CSP for Demo Embeds
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  frame-src https://your-domain.com;
  script-src 'self' https://your-domain.com;
  img-src 'self' https://your-domain.com data:;
  style-src 'self' 'unsafe-inline' https://your-domain.com;
  connect-src 'self' https://your-domain.com;
">
```

#### CSP for JavaScript Widget
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' https://your-domain.com;
  connect-src 'self' https://your-domain.com;
  img-src 'self' https://your-domain.com data:;
  style-src 'self' 'unsafe-inline';
">
```

### iframe Security

#### Sandbox Attributes
```html
<iframe 
  src="https://your-domain.com/embed/YOUR_DEMO_ID"
  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
  width="800" 
  height="600"
></iframe>
```

#### Allow Attributes for Enhanced Features
```html
<iframe 
  src="https://your-domain.com/embed/YOUR_DEMO_ID"
  allow="fullscreen; autoplay; camera; microphone"
  width="800" 
  height="600"
></iframe>
```

### Domain Restrictions

Configure allowed domains in your demo settings:

```javascript
// In your demo configuration
{
  "allowedDomains": [
    "https://yourwebsite.com",
    "https://www.yourwebsite.com",
    "https://staging.yourwebsite.com"
  ],
  "allowLocalhost": true, // For development
  "requireHttps": true
}
```

## Troubleshooting

### Common Issues

#### 1. Demo Not Loading

**Symptoms**: Blank iframe, loading spinner that doesn't complete
**Diagnostic Steps**:
```javascript
// Check if demo URL is accessible
fetch('https://your-domain.com/embed/YOUR_DEMO_ID')
  .then(response => {
    console.log('Demo response status:', response.status);
    if (!response.ok) {
      console.error('Demo not accessible:', response.statusText);
    }
  })
  .catch(error => {
    console.error('Network error:', error);
  });
```

**Common Solutions**:
- Verify demo is published and accessible
- Check for typos in demo ID
- Ensure your domain is whitelisted (if domain restrictions are enabled)
- Check browser console for JavaScript errors

#### 2. Cross-Origin Issues

**Symptoms**: Console errors about CORS, postMessage failures
**Solutions**:
```javascript
// Proper postMessage handling
window.addEventListener('message', function(event) {
  // Verify origin for security
  if (event.origin !== 'https://your-domain.com') {
    return;
  }
  
  // Handle the message
  console.log('Received message:', event.data);
});
```

#### 3. Responsive Issues

**Symptoms**: Demo doesn't resize properly, content cut off on mobile
**CSS Solution**:
```css
.responsive-demo-container {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  overflow: hidden;
}

.responsive-demo-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

#### 4. Performance Issues

**Symptoms**: Slow loading, laggy interactions
**Optimization Checklist**:
- Implement lazy loading for below-the-fold demos
- Use appropriate image formats and compression
- Minimize the number of simultaneously loaded demos
- Consider using thumbnails with click-to-load

### Testing Checklist

Before deploying demos to production:

#### Functionality Testing
- [ ] Demo loads correctly in target browsers
- [ ] All interactive elements work as expected
- [ ] Navigation controls function properly
- [ ] Auto-start behavior works correctly
- [ ] Theme switching works (if applicable)

#### Performance Testing
- [ ] Demo loads within 3 seconds on 3G connection
- [ ] No significant impact on page load speed
- [ ] Smooth animations and transitions
- [ ] Proper behavior during network interruptions

#### Security Testing  
- [ ] Demo only loads from authorized domains
- [ ] No JavaScript errors in console
- [ ] CSP policies don't block demo functionality
- [ ] iframe sandbox restrictions work correctly

#### Mobile Testing
- [ ] Demo displays correctly on various screen sizes
- [ ] Touch interactions work properly
- [ ] Text remains readable on small screens
- [ ] Demo controls are accessible on mobile

#### Analytics Testing
- [ ] View events are tracked correctly
- [ ] Completion events fire properly
- [ ] Custom event tracking works (if implemented)
- [ ] A/B testing variants load correctly

### Getting Help

If you encounter issues not covered in this guide:

1. **Check Browser Console**: Look for JavaScript errors or network issues
2. **Test in Isolation**: Load the demo directly to isolate embedding issues
3. **Review Documentation**: Check the main usage guide for additional context
4. **Contact Support**: Provide demo ID, embed code, and browser details

---

This embedding guide should help you successfully integrate demos into your website or application. For additional features or custom implementations, please refer to the API documentation or contact support.
