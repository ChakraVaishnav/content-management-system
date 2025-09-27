# CMS Frontend - React Application

A modern, responsive Content Management System (CMS) frontend built with React, featuring user authentication, page management, and a beautiful UI.

## Features

- **Landing Page**: Modern, attractive homepage with call-to-action buttons
- **User Authentication**: Signup and login with form validation
- **Dashboard**: View and manage all pages with publish/unpublish functionality
- **Page Editor**: Create and edit pages with real-time validation
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Protected Routes**: Secure authentication-based routing

## Tech Stack

- **React 19** with functional components and hooks
- **React Router** for navigation
- **Axios** for API communication
- **CSS3** with custom properties and modern styling
- **Vite** for fast development and building

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8081`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

The application expects the following backend endpoints:

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login

### Pages Management
- `GET /pages` - Fetch all pages
- `POST /pages` - Create new page
- `PUT /pages/:id` - Update existing page
- `PATCH /pages/:id/status` - Toggle page publish status

## Project Structure

```
src/
├── api/
│   └── axiosConfig.js      # Axios configuration
├── components/
│   ├── LandingPage.jsx     # Homepage component
│   ├── LandingPage.css
│   ├── SignupPage.jsx      # User registration
│   ├── SignupPage.css
│   ├── LoginPage.jsx       # User authentication
│   ├── LoginPage.css
│   ├── Dashboard.jsx       # Pages management
│   ├── Dashboard.css
│   ├── EditorPage.jsx      # Page creation/editing
│   └── EditorPage.css
├── App.jsx                 # Main app with routing
├── App.css                 # App-level styles
├── index.css               # Global styles and CSS variables
└── main.jsx                # Application entry point
```

## Features in Detail

### Landing Page
- Modern gradient background with glassmorphism effects
- Feature highlights with icons
- Call-to-action buttons for signup and login
- Responsive design with mobile-first approach

### Authentication
- Form validation with real-time error feedback
- Secure token storage in localStorage
- Automatic redirect based on authentication status
- Error handling for API failures

### Dashboard
- Grid layout for page cards
- Status indicators (Published/Draft)
- Quick actions (Edit, Publish/Unpublish)
- Empty state for new users
- Real-time updates after actions

### Page Editor
- Clean, distraction-free writing interface
- Character count for content
- Form validation before submission
- Support for both creating and editing pages

## Styling

The application uses a custom CSS system with:
- CSS custom properties for consistent theming
- Modern color palette (blues for trust, greens for action)
- Responsive grid layouts
- Smooth animations and transitions
- Accessibility-focused design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Functional components with hooks
- ES6+ JavaScript features
- Consistent naming conventions
- Clean, readable code structure

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.