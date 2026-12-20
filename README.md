# 🧣 Blanket Run

> **Winter Hackathon Project** - Coordinate winter clothing donations from donors to shelters through volunteer "blanket runs"

[![Deployed on AWS Amplify](https://img.shields.io/badge/Deployed-AWS_Amplify-FF9900?style=flat&logo=amazonaws)](https://blanket-run-agz3xc.amplify.app)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A full-stack web application that connects donors, volunteers, and shelters to efficiently distribute winter clothing to those in need. Features a retro pixel-art design with real-time coordination and activity tracking.

## 🚀 Live Demo

**Production**: [blanket-run-agz3xc.amplify.app](https://blanket-run-agz3xc.amplify.app)

**Demo Credentials**: Sign up with any email to test the app (demo mode uses sample data)

## ✨ Features

### Core Functionality
- 📦 **Donation Management** - Donors list available winter items (jackets, blankets, gloves, etc.)
- 🏠 **Shelter Requests** - Shelters specify their needs and track incoming deliveries
- 🚗 **Volunteer Runs** - Volunteers claim items and coordinate pickup/delivery
- 📍 **Area-Based Routing** - Filter donations by pickup area for efficient routes
- ✅ **Status Tracking** - Real-time updates: Claimed → Picked Up → Delivered
- 📋 **Activity Log** - Complete audit trail showing who did what and when
- 👤 **User-Specific Actions** - Authenticated users' names appear in activity logs

### User Experience
- 🎮 **Retro Pixel Design** - Nostalgic game-style UI with custom pixel art
- ❄️ **Winter Theme** - Animated snowflakes and seasonal colors
- 📱 **Responsive Layout** - Works on desktop and mobile devices
- 🔐 **AWS Cognito Auth** - Secure user authentication and session management
- 💾 **Demo Mode** - Try the app with sample data (no backend setup required)

## 🛠️ Tech Stack

### Frontend
- **React 18.2** with TypeScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Custom Pixel Art** - Hand-crafted icons and characters

### Backend & Services
- **AWS Cognito** - User authentication
- **AWS DynamoDB** - NoSQL database (production mode)
- **localStorage** - Client-side storage (demo mode)
- **AWS Amplify** - Hosting and deployment

### Code Quality
- **TypeScript** - Type safety and better DX
- **ESLint** - Code linting (zero warnings)
- **Modular Architecture** - Separation of concerns

## 📸 Screenshots

### Home Dashboard
Stats overview showing available donations and shelter requests at a glance.

### Claim a Run
3-step process: Pick a load → Pick a shelter → Set quantity

### Activity Log
Real-time feed showing all actions with timestamps and user attribution.

## 🎯 Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **Git** for cloning the repository

### Local Development (Demo Mode)

1. **Clone the repository**
```bash
git clone https://github.com/Krishna5006/Blanket-Run.git
cd Blanket-Run
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

The app runs in **demo mode** by default, using sample data stored in localStorage. No backend setup required!

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```bash
# AWS Region
VITE_AWS_REGION=ap-south-1

# Cognito Authentication
VITE_AWS_USER_POOL_ID=your-user-pool-id
VITE_AWS_USER_POOL_WEB_CLIENT_ID=your-client-id

# Demo Mode (true = sample data, false = DynamoDB)
VITE_DEMO_MODE=true

# Optional: DynamoDB Direct Access (if not using demo mode)
VITE_AWS_ACCESS_KEY_ID=your-access-key
VITE_AWS_SECRET_ACCESS_KEY=your-secret-key
```

See `.env.example` for a template.

### Production Deployment

The app is deployed on **AWS Amplify** with these environment variables configured:
- `VITE_DEMO_MODE=true` - Uses sample data
- `VITE_AWS_USER_POOL_ID` - Cognito user pool
- `VITE_AWS_USER_POOL_WEB_CLIENT_ID` - Cognito client ID

## 📱 How It Works

### For Donors
1. Create a donation listing with available items
2. Specify pickup location and area
3. Wait for volunteer to claim items
4. Coordinate pickup when contacted

### For Shelters
1. Submit a request for needed items
2. Track incoming deliveries
3. See real-time updates as items arrive

### For Volunteers
1. **Browse donations** by area
2. **Claim items** that match shelter needs
3. **Confirm pickup** after collecting from donor
4. **Mark delivered** after dropping off at shelter
5. **Track all your runs** in one dashboard

## 🏗️ Project Structure

```
blanket-run/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx      # Styled button component
│   │   ├── Card.tsx        # Card container
│   │   ├── Layout.tsx      # Main app layout
│   │   ├── Modal.tsx       # Modal dialogs
│   │   └── ...
│   ├── pages/              # Route-level pages
│   │   ├── HomePage.tsx    # Dashboard with stats
│   │   ├── DonationsPage.tsx
│   │   ├── SheltersPage.tsx
│   │   ├── ClaimRunPage.tsx
│   │   └── ...
│   ├── services/           # Data access layer
│   │   ├── dataService.ts       # Abstract interface
│   │   ├── mockDataService.ts   # Demo mode (localStorage)
│   │   ├── awsDataService.ts    # Production (DynamoDB)
│   │   └── logic/              # Business logic
│   ├── contexts/           # React contexts
│   │   └── AuthContext.tsx # Authentication state
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Helper functions
│   │   ├── format.ts       # Date/text formatting
│   │   ├── validation.ts   # Input validation
│   │   └── icons.ts        # Icon mappings
│   ├── config/             # Configuration
│   │   └── aws.ts          # AWS settings
│   └── assets/             # Static assets
│       ├── icons/          # Pixel art icons
│       └── fonts/          # Custom fonts
├── docs/                   # Documentation
│   ├── ARCHITECTURE.md     # System design
│   ├── AWS_SETUP.md        # AWS configuration guide
│   └── ...
├── public/                 # Static files
│   └── _redirects          # SPA routing config
└── ...config files
```

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type check
npm run type-check
```

### Code Quality

- ✅ **Zero ESLint warnings**
- ✅ **Full TypeScript coverage**
- ✅ **No `any` types**
- ✅ **Modular architecture**

## 🎨 Design Features

### Retro Pixel Art Style
- Custom pixel art icons for all item types
- Retro gaming aesthetic with chunky borders
- Pixel-perfect character illustrations
- Nostalgic color palette

### Winter Theme
- Animated falling snowflakes
- Seasonal blue and white color scheme
- Winter-themed footer scene
- Cozy, warm user experience

### UX Highlights
- Clear visual hierarchy with stats cards
- One-click actions for key workflows
- Loading states and error handling
- Responsive design for all screen sizes

## 🔐 Security & Privacy

- ✅ **No hardcoded credentials** - All secrets in environment variables
- ✅ **Contact privacy** - Donor/shelter details only shown to assigned volunteers
- ✅ **Input validation** - All forms validated before submission
- ✅ **XSS protection** - User input sanitized
- ✅ **Authentication** - AWS Cognito for secure user management
- ✅ **Sample data clearly labeled** - Demo data marked as "(Sample)"

## 🚧 Known Limitations

This is a hackathon MVP. Future enhancements could include:

- 📍 Interactive maps with geolocation
- 🗺️ Automatic route optimization for volunteers
- 📱 Push notifications for status updates
- 📸 Photo verification of items
- 💬 In-app messaging between users
- 📊 Analytics dashboard for shelters
- 🔍 Advanced search and filters
- 📅 Scheduled pickup times

## 📚 Documentation

Additional documentation is available in the `/docs` directory:

- **[ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System architecture and design decisions
- **[AWS_SETUP.md](docs/AWS_SETUP.md)** - Detailed AWS configuration guide
- **[COGNITO_SETUP.md](docs/COGNITO_SETUP.md)** - Authentication setup instructions
- **[DEMO_GUIDE.md](docs/DEMO_GUIDE.md)** - How to present the demo

## 🤝 Contributing

This was built for a hackathon, but contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👨‍💻 Author

Built with ❤️ for the Winter Hackathon by [Krishna Bisht](https://github.com/Krishna5006)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Winter Hackathon organizers
- AWS for cloud services
- React and Vite communities
- All open-source contributors

---

<div align="center">

**[Live Demo](https://blanket-run-agz3xc.amplify.app)** • **[Report Bug](https://github.com/Krishna5006/Blanket-Run/issues)** • **[Request Feature](https://github.com/Krishna5006/Blanket-Run/issues)**

Made with 🧣 for those who need warmth this winter

</div>
