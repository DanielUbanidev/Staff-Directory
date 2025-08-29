# Staff Directory Management System

A modern, responsive web application for managing employee information, grade levels, and organizational structure. Built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Employee Management**: Add, edit, and view employee profiles
- **Directory Dashboard**: Browse employees with advanced filtering and search
- **Grade Level Management**: Organize employees by hierarchical grade levels
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **Real-time Search**: Instant search and filtering capabilities
- **Data Visualization**: Statistics cards and employee overview

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Build Tool**: Vite 5.0.0
- **Styling**: Tailwind CSS 3.4.6
- **Routing**: React Router DOM 6.0.2
- **UI Components**: Radix UI, Lucide React icons
- **State Management**: React Hooks
- **Development**: Hot reload, TypeScript paths support

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js) or **yarn**

You can check your versions by running:
```bash
node --version
npm --version
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd staffdirectory
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

The application will open in your browser at `http://localhost:4028`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run serve
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Core UI components (Header, Sidebar, etc.)
│   ├── AppIcon.jsx     # Application icon component
│   ├── ErrorBoundary.jsx # Error handling component
│   └── ScrollToTop.jsx # Scroll behavior component
├── pages/              # Application pages
│   ├── employee-directory-dashboard/    # Main dashboard
│   ├── add-edit-employee-form/         # Employee form
│   ├── employee-profile-detail-view/   # Employee profile
│   ├── grade-level-management/         # Grade level management
│   └── NotFound.jsx                    # 404 page
├── styles/             # CSS and Tailwind configuration
├── utils/              # Utility functions and helpers
├── App.jsx             # Main application component
├── Routes.jsx          # Application routing
└── index.jsx           # Application entry point
```

## 🎯 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Preview production build

## 🌐 Application Routes

- `/` - Employee Directory Dashboard (default)
- `/employee-directory-dashboard` - Main dashboard view
- `/add-edit-employee-form` - Add/Edit employee form
- `/employee-profile-detail-view` - Individual employee profile
- `/grade-level-management` - Grade level management interface

## 🔧 Configuration

### Vite Configuration
The project uses Vite with the following configuration:
- Development server runs on port 4028
- Build output directory: `build/`
- React plugin with TypeScript paths support
- Component tagger for development

### Tailwind CSS
Tailwind CSS is configured with:
- Forms plugin for better form styling
- Custom color schemes for grade levels
- Responsive design utilities

## 📱 Responsive Design

The application is fully responsive and includes:
- Mobile-friendly navigation
- Collapsible sidebar for smaller screens
- Touch-friendly interface elements
- Adaptive layouts for different screen sizes

## 🎨 UI Components

The project includes a comprehensive set of reusable UI components:
- **Header**: Navigation and user controls
- **Sidebar**: Main navigation menu
- **EmployeeCard/Table**: Employee display components
- **FilterBar**: Search and filtering interface
- **StatsCards**: Data visualization components
- **Form Components**: Input fields, buttons, and form controls

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - The development server runs on port 4028
   - If the port is busy, you can change it in `vite.config.mjs`

2. **Dependencies Issues**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

3. **Build Errors**
   - Ensure all dependencies are properly installed
   - Check for any TypeScript or linting errors

### Development Tips

- Use the browser's developer tools to debug
- Check the console for any error messages
- The application includes error boundaries for graceful error handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

