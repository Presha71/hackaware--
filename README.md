# HackAware - Interactive Cybersecurity Education Platform

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/yourusername/hack-aware)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

HackAware is a comprehensive cybersecurity education platform that provides interactive phishing simulation training with advanced user tracking and analytics. Built with modern web technologies, it offers real-time insights into learning patterns and skill development.

## 🚀 Features

### 📧 Phishing Simulation Engine
- **Multi-Category Templates**: Business, Social, and Technical phishing scenarios
- **Dynamic Email Rendering**: Handlebars-based template system with multiple layouts
- **Difficulty Scaling**: 3-tier difficulty system (Beginner → Advanced)
- **Real-time Decision Tracking**: Capture user choices and response times

### 📊 Advanced Analytics Dashboard
- **Real-time Visualization**: Interactive charts using Recharts
- **Skill Progression Tracking**: 6 specialized cybersecurity skill categories
- **Performance Metrics**: Success rates, time-to-identify, confidence levels
- **Engagement Analysis**: Interaction heatmaps and behavior patterns

### 🎯 User Interaction Tracking (Component 3)
- **Comprehensive Event Logging**: Mouse movements, clicks, scrolls, form interactions
- **Session Management**: Device tracking, timezone awareness, session duration
- **Progress Analytics**: Experience points, achievement system, learning paths
- **Skill Assessment**: Detailed evaluation with personalized feedback

### 🗄️ Database Infrastructure
- **Turso Integration**: Modern SQLite-compatible database with edge deployment
- **Mock Database Support**: Full offline development capabilities
- **Optimized Schema**: Indexed tables for high-performance analytics
- **Real-time Sync**: React Query integration for live data updates

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build System**: Vite with HMR and optimized bundling
- **Database**: Turso (LibSQL) with mock database fallback
- **Analytics**: Recharts for data visualization
- **State Management**: React Query (TanStack Query)
- **Email Rendering**: Handlebars templates with React Email components
- **Testing**: Jest with React Testing Library

## 📦 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Optional: Turso account for production database

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/hack-aware.git
cd hack-aware

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup (Optional)
```bash
# Copy environment template
cp .env.example .env

# Add your Turso credentials (optional - app works with mock database)
VITE_TURSO_DB_URL=libsql://hackaware-presha11.aws-ap-northeast-1.turso.io
VITE_TURSO_DB_AUTH_TOKEN=your-auth-token
```

## 🎮 Using the Application

### 1. Template Management
- Browse pre-built phishing templates
- Create custom scenarios with rich editor
- Preview emails with realistic rendering
- Configure difficulty and learning objectives

### 2. Interactive Simulations
- Launch phishing scenarios with one click
- Real-time interaction tracking starts automatically
- Make decisions and receive immediate feedback
- View detailed analysis of your performance

### 3. Analytics Dashboard
- Monitor learning progress across skill categories
- Visualize improvement trends over time
- Identify areas for focused practice
- Compare performance across different scenarios

### 4. Database Management
- Initialize database with sample data
- Monitor connection status
- Reset and reseed data for testing
- Export analytics for external analysis

### 5. Testing Interface
- Comprehensive test suite for interaction tracking
- Manual event simulation and verification
- Real-time feedback on tracking accuracy
- Performance monitoring and debugging

## 📊 Project Structure

```
hack-aware/
├── src/
│   ├── components/          # React components
│   │   ├── analytics/       # Dashboard and charts
│   │   ├── emails/          # Email rendering
│   │   ├── phishing/        # Simulation interface
│   │   ├── shared/          # Reusable components
│   │   └── templates/       # Template management
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Core utilities
│   │   ├── db.ts           # Database configuration
│   │   ├── initDb.ts       # Database initialization
│   │   ├── mockDb.ts       # Development database
│   │   └── queryClient.ts  # React Query setup
│   ├── phishing/           # Core business logic
│   │   ├── repositories/   # Data access layer
│   │   └── services/       # Business services
│   ├── types/              # TypeScript definitions
│   └── emails/             # Email templates
├── public/                 # Static assets
└── dist/                  # Build output
```

## 🧪 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Production build
npm run preview      # Preview production build
npm run test         # Run test suite
npm run lint         # Code quality checks
npm run email:dev    # Email template development
```

### Development Features
- **Hot Module Replacement**: Instant updates during development
- **Mock Database**: Full functionality without external dependencies
- **TypeScript**: Complete type safety and IntelliSense
- **Debugging Tools**: Browser DevTools integration
- **Test Interface**: Interactive testing and verification

### Database Development
The application includes a comprehensive mock database service that provides:
- Full feature simulation without external dependencies
- Pre-populated sample data for immediate testing
- Real-time analytics and progress tracking
- Easy reset and reseeding capabilities

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Turso** for modern SQLite database infrastructure
- **React Team** for the incredible React ecosystem
- **Recharts** for beautiful data visualization components
- **Tailwind CSS** for rapid UI development
- **Vite** for lightning-fast build tooling

## 📞 Support

- 📖 **Documentation**: [Full Documentation](docs/)
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/yourusername/hack-aware/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/hack-aware/discussions)
- 📧 **Email**: support@hackaware.com

---

**HackAware** - *Making Cybersecurity Education Interactive and Effective* 🛡️
