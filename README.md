# Newsly Pro - Modern News Platform

A comprehensive news aggregation platform built with React that delivers trending articles and offers premium features with a seamless user experience. This platform revolutionizes how users consume news with advanced filtering, subscription-based premium content, and responsive design.

## 🌐 Live Demo

**Live Site:** [https://premium-newspaper.web.app](https://premium-newspaper.web.app)

## 👨‍💼 Admin Credentials

- **Username:** admin@Newsly.com
- **Password:** Admin@123

## ✨ Key Features

• **Trending Articles Slider** - Dynamic carousel showcasing the most viewed articles with real-time view tracking
• **Advanced Article Management** - Complete CRUD operations with admin approval system and status tracking
• **Premium Subscription System** - Time-based subscription plans with automatic expiration handling
• **Multi-Publisher Support** - Comprehensive publisher management with logo and branding integration
• **Smart Search & Filtering** - Backend-powered search by title, publisher, and tags with real-time results
• **Responsive Design** - Optimized for mobile, tablet, and desktop with dedicated dashboard responsiveness
• **JWT Authentication** - Secure authentication system with persistent login sessions and route protection
• **Real-time Statistics** - Dynamic user statistics with animated counters and interactive charts
• **Role-based Access Control** - Separate user and admin interfaces with granular permissions
• **Image Upload Integration** - Seamless image handling through ImgBB/Cloudinary with optimization

## 🛠️ Technologies Used

### Frontend
- **React 18** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing with protected routes
- **TanStack Query** - Advanced data fetching, caching, and synchronization
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **React Hook Form** - Performant form handling with validation
- **React Select** - Advanced multi-select dropdown components
- **React CountUp** - Animated number counters for statistics
- **React Google Charts** - Interactive data visualization
- **SweetAlert2** - Beautiful alerts and notifications
- **Swiper.js** - Touch-enabled slider components

### Backend Integration
- **Firebase Authentication** - Secure user authentication and authorization
- **MongoDB** - NoSQL database for flexible data storage
- **Express.js** - RESTful API endpoints
- **JWT** - JSON Web Tokens for secure API communication
- **ImgBB/Cloudinary** - Cloud-based image storage and optimization

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Firebase account and project setup
- MongoDB database connection

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Newsly-frontend.git
   cd Newsly-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
   REACT_APP_IMGBB_API_KEY=your_imgbb_api_key
   REACT_APP_SERVER_URL=your_backend_server_url
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   The application will open at `http://localhost:3000`

## 📱 Responsive Design

The application is fully responsive across all device types:

- **Mobile (320px - 768px):** Optimized touch interface with collapsible navigation
- **Tablet (768px - 1024px):** Enhanced layout with touch-friendly components  
- **Desktop (1024px+):** Full-featured interface with sidebar navigation and multi-column layouts

## 🔐 Authentication & Security

### User Authentication
- Email/password registration and login
- Social authentication (Google/Facebook/GitHub)
- JWT-based session management
- Persistent login sessions
- Protected route navigation

### Security Features
- Environment variable protection for sensitive data
- Input validation and sanitization
- XSS protection through React's built-in security
- Secure API communication with JWT tokens

## 👥 User Roles & Permissions

### Regular Users
- Browse and search all approved articles
- Add articles (1 article limit for free users)
- View personal article dashboard
- Update profile information
- Subscribe to premium plans

### Premium Users
- All regular user features
- Access to premium articles section
- Unlimited article publishing
- Priority content access

### Administrators
- Complete user management system
- Article approval and moderation workflow
- Publisher management and branding
- Analytics dashboard with charts
- Premium content designation

## 📊 Key Functionalities

### Article Management
- **Create:** Rich article editor with image uploads and publisher selection
- **Read:** Detailed article view with automatic view tracking
- **Update:** In-place editing for user's own articles
- **Delete:** Soft delete with admin recovery options

### Subscription System
- Flexible subscription periods (1 minute, 5 days, 10 days)
- Automatic subscription expiration handling
- Payment integration ready
- Premium content access control

### Search & Discovery
- Real-time search by article title
- Multi-parameter filtering (publisher, tags, status)
- Trending articles based on view counts
- Publisher-specific content browsing

## 🎨 UI/UX Features

- **Modern Design:** Clean, professional interface with intuitive navigation
- **Loading States:** Skeleton loaders and progress indicators
- **Error Handling:** User-friendly error messages and fallback states
- **Accessibility:** WCAG compliant with keyboard navigation support
- **Performance:** Optimized bundle size with code splitting and lazy loading

## 📈 Performance Optimizations

- React.memo for component memoization
- TanStack Query for intelligent caching
- Image lazy loading and optimization
- Code splitting with React.lazy
- Bundle analysis and optimization

<!-- ## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request -->

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

<!-- ## 📞 Contact -->

<!-- **Project Maintainer:** Your Name  
**Email:** your.email@example.com  
**LinkedIn:** [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)  
**Portfolio:** [https://yourportfolio.com](https://yourportfolio.com) -->

---

⭐ **Star this repository if you found it helpful!** ⭐