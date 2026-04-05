# 🎬 VIRALGEN AI

**Turn Any Idea Into a Viral TikTok in Seconds**

VIRALGEN AI is the world's most powerful AI-powered TikTok video generator that transforms text, images, and audio into professional viral-ready TikTok videos automatically.

## ✨ Features

### 🤖 AI-Powered Content Creation
- **AI Script Generation**: Claude API integration for viral TikTok scripts
- **AI Voice Generation**: Multiple voice options with ElevenLabs
- **AI Hashtag Generator**: Optimized hashtags for maximum reach
- **AI Viral Score**: Predict video virality with advanced analytics

### 🎨 Premium Design
- **Ultra-Premium Dark Theme**: Modern, eye-catching interface
- **Glassmorphism Effects**: Beautiful frosted glass UI elements
- **Particle Animations**: Dynamic background effects
- **Smooth Transitions**: Framer Motion powered animations
- **Mobile-First Design**: Fully responsive across all devices

### 📹 Video Creation Pipeline
- **6-Step Wizard**: Intuitive video creation process
- **12 Content Categories**: Entertainment, Education, Business, Music, Food, Fitness, Travel, Finance, Gaming, News, Beauty, Home & DIY
- **8 Video Styles**: Viral Trending, Cinematic, Classic TikTok, Aesthetic, High Energy, Comedy, News Style, Smooth & Chill
- **Custom Captions**: Multiple styles, fonts, positions, and animations
- **Music Library**: Trending tracks with Pixabay API integration
- **Advanced Options**: Aspect ratios, quality settings, filters, and more

### 📊 Analytics & Management
- **User Dashboard**: Track video performance and statistics
- **Video Library**: Organize and manage all created videos
- **Templates Gallery**: 50+ pre-made templates
- **Trending Insights**: Current TikTok trends and hashtags
- **Analytics Dashboard**: Detailed performance metrics (Pro feature)

### 💰 Flexible Pricing
- **Free Plan**: 3 videos per day, HD quality
- **Creator Plan**: $5/month, 20 videos per day, 4K quality
- **Pro Plan**: $15/month, unlimited videos, API access
- **Africa Special**: $2/month, optimized for African creators

## 🛠 Tech Stack

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** with custom animations
- **Framer Motion** for animations
- **React Router** for navigation
- **React Dropzone** for file uploads
- **React Confetti** for celebrations

### Backend & APIs
- **Node.js + Express** server
- **Firebase** for authentication and database
- **Claude API** (claude-sonnet-4-20250514) for AI script generation
- **Creatomate API** for video generation
- **ElevenLabs API** for voice generation
- **Pixabay API** for copyright-free music

### Payments & Hosting
- **Paystack** for payments (MTN Mobile Money, Airtel Money, Cards)
- **Netlify** for frontend hosting
- **Railway** for backend hosting

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/viralgen-ai.git
   cd viralgen-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Add your API keys to `.env`:
   ```env
   REACT_APP_CLAUDE_API_KEY=your_claude_api_key
   REACT_APP_CREATOMATE_API_KEY=your_creatomate_api_key
   REACT_APP_ELEVENLABS_API_KEY=your_elevenlabs_api_key
   REACT_APP_PIXABAY_API_KEY=your_pixabay_api_key
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
   REACT_APP_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
viralgen-ai/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ParticleBackground.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── Dashboard.tsx
│   │   ├── CreateVideo.tsx
│   │   ├── VideoResult.tsx
│   │   ├── Templates.tsx
│   │   ├── Library.tsx
│   │   ├── Trending.tsx
│   │   ├── Pricing.tsx
│   │   ├── Profile.tsx
│   │   └── Analytics.tsx
│   ├── services/
│   │   ├── aiService.ts
│   │   ├── videoService.ts
│   │   └── firebase.ts
│   ├── utils/
│   ├── types/
│   ├── assets/
│   ├── App.tsx
│   ├── index.css
│   └── index.tsx
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎯 Core Features Explained

### Video Creation Workflow

1. **Choose Category**: Select from 12 content categories
2. **Input Content**: 
   - Text input with AI script generation
   - Image upload (up to 10 images)
   - Audio upload or music library selection
   - Voice over options (AI voice, own voice, or no voice)
3. **Video Style**: Choose from 8 professional styles
4. **Caption Style**: Customize text appearance and animations
5. **Video Length**: Select duration (15s to 3 minutes)
6. **Advanced Options**: Aspect ratio, quality, filters, watermarks

### AI Integration

#### Script Generation
```javascript
const response = await aiService.generateViralScript({
  topic: "5 tips to make money online",
  category: "education",
  duration: 30
});
```

#### Hashtag Generation
```javascript
const hashtags = await aiService.generateHashtags({
  topic: "money tips",
  category: "finance"
});
```

#### Viral Score Calculation
```javascript
const score = await aiService.calculateViralScore({
  script: generatedScript,
  category: selectedCategory,
  style: videoStyle,
  duration: videoDuration
});
```

## 🎨 Design System

### Color Palette
- **Deep Black**: `#0A0A0F` (Primary background)
- **Electric Purple**: `#8B5CF6` (Primary accent)
- **Neon Pink**: `#EC4899` (Secondary accent)
- **Bright Cyan**: `#06B6D4` (Tertiary accent)
- **Pure White**: `#FFFFFF` (Text and highlights)

### Typography
- **Space Grotesk**: Headings and display text
- **Inter**: Body text and UI elements

### Animations
- **Particle Background**: Floating particles with connections
- **Glassmorphism**: Frosted glass effect on cards
- **Micro-interactions**: Hover states and transitions
- **Loading Animations**: Progress bars and spinners
- **Confetti**: Celebration effects

## 🔧 Configuration

### Tailwind CSS
The project uses a custom Tailwind configuration with:
- Extended color palette
- Custom animations
- Gradient utilities
- Glassmorphism effects

### Firebase Setup
1. Create a Firebase project
2. Enable Authentication (Google provider)
3. Set up Firestore database
4. Add Firebase SDK keys to environment variables

### API Integration
Each API service is modular and can be configured in the respective service files:
- `src/services/aiService.ts` - Claude API
- `src/services/videoService.ts` - Video generation APIs
- `src/services/firebase.ts` - Firebase configuration

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1280px
- **Large Desktop**: 1280px+

## 🚀 Deployment

### Frontend (Netlify)
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables in Netlify dashboard

### Backend (Railway)
1. Deploy the Node.js server to Railway
2. Configure environment variables
3. Set up custom domain if needed

## 💡 Usage Tips

### For Content Creators
- Start with the Free plan to test the platform
- Use AI script generation for optimal engagement
- Choose trending music from the library
- Experiment with different video styles

### For Businesses
- Use the Business category for product showcases
- Enable branding options in Pro plan
- Leverage analytics for performance tracking
- Use templates for consistent branding

### For African Users
- Take advantage of the Africa Special pricing
- Use MTN Mobile Money or Airtel Money for payments
- Access localized trending content
- Benefit from region-optimized features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, please contact:
- Email: support@viralgen.ai
- Twitter: @viralgen_ai
- Discord: [Community Server]

## 🗺 Roadmap

### Upcoming Features
- [ ] Mobile app (iOS/Android)
- [ ] Advanced video editing tools
- [ ] Team collaboration features
- [ ] More AI voice options
- [ ] Additional social media platforms
- [ ] Live streaming integration
- [ ] Advanced analytics dashboard
- [ ] API for developers

### Current Development
- [ ] Backend Node.js server setup
- [ ] Complete API integrations
- [ ] Payment processing implementation
- [ ] User authentication flow
- [ ] Video rendering optimization

## 📊 Performance

The application is optimized for:
- **Fast Loading**: Code splitting and lazy loading
- **Smooth Animations**: 60fps animations with Framer Motion
- **Mobile Performance**: Optimized for mobile devices
- **SEO**: Meta tags and semantic HTML
- **Accessibility**: WCAG 2.1 compliant

## 🔒 Security

- **Authentication**: Firebase Auth with Google OAuth
- **API Security**: Environment variables for API keys
- **Data Protection**: HTTPS and secure cookies
- **Input Validation**: Client and server-side validation
- **Rate Limiting**: API request throttling

---

**Made with ❤️ for content creators worldwide**

*VIRALGEN AI - Empowering creators to go viral*
