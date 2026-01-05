# Employee Management System

A modern, full-featured Employee Management Dashboard built with React.js. This application provides a complete solution for managing employee data with authentication, CRUD operations, filtering, searching, and printing capabilities.

## Features

### 1. **Authentication**
- Mock login system with email/password
- Session persistence using localStorage
- Protected routes - Dashboard access requires login
- Auto-redirect to login if session expires
- Logout functionality

### 2. **Dashboard Summary**
- **Total Employees Count**: Displays the total number of employees
- **Active Employees**: Shows count of active employees
- **Inactive Employees**: Shows count of inactive employees
- Summary cards with visual icons and color-coded indicators

### 3. **Employee Management**

#### Employee List
- Interactive table displaying all employees with:
  - Employee ID
  - Profile Image (with avatar fallback)
  - Full Name
  - Gender (Male/Female/Other)
  - Date of Birth (DOB)
  - State of residence
  - Active/Inactive status (clickable toggle)
  - Action buttons (Edit/Delete)
  - Print functionality

#### Employee Form (Add/Edit)
- **Full Name**: Text input with validation
- **Gender**: Dropdown selection (Male/Female/Other)
- **Date of Birth**: Date picker with validation
  - Must be in the past
  - Employee must be at least 18 years old
- **Profile Image**: 
  - Image upload with file picker
  - Live image preview before saving
  - Remove image option
  - Supports all common image formats
- **State**: Dropdown with all 50 US states
- **Active Status**: Toggle checkbox
- **Form Validation**: Real-time error messages
- **Reusable Form**: Same form for both Add and Edit operations

### 4. **Search & Filtering**
- **Search by Name**: Real-time search across employee names
- **Filter by Gender**: Filter employees by selected gender
- **Filter by Status**: Filter employees by Active/Inactive status
- **Combined Filtering**: All filters work together seamlessly
- **Clear Filters**: One-click button to reset all filters
- **Live Updates**: Filters update results instantly

### 5. **Actions**
- **Add Employee**: Opens form modal to add new employee
- **Edit Employee**: Edit existing employee data
- **Delete Employee**: Delete with confirmation modal
- **Toggle Status**: Click status badge to toggle Active/Inactive
- **Print List**: Print formatted employee list

### 6. **UI/UX Features**
- Modern gradient color scheme (Purple/Blue)
- Responsive design for all screen sizes
- Smooth animations and transitions
- Loading states
- Empty states with helpful messages
- Modal dialogs for forms and confirmations
- Clean typography and proper spacing
- Color-coded status indicators
- Hover effects on interactive elements

## Tech Stack

- **Frontend Framework**: React.js 19.2.3
- **Routing**: React Router v6
- **State Management**: React Context API + Local State
- **Data Persistence**: localStorage (Mock API)
- **Styling**: CSS3 (Custom stylesheets)
- **Package Manager**: npm
- **Development Server**: react-scripts (Create React App)

## Project Structure

```
employee-management-system/
├── src/
│   ├── components/
│   │   ├── DashboardSummary.js       # Dashboard statistics cards
│   │   ├── EmployeeForm.js           # Form for Add/Edit employees
│   │   ├── EmployeeList.js           # Employee table component
│   │   ├── ProtectedRoute.js         # Route protection wrapper
│   │   └── SearchAndFilter.js        # Search and filter controls
│   ├── context/
│   │   └── AuthContext.js            # Authentication context
│   ├── pages/
│   │   ├── Login.js                  # Login page
│   │   └── Dashboard.js              # Main dashboard page
│   ├── services/
│   │   └── employeeService.js        # Mock API/localStorage service
│   ├── styles/
│   │   ├── dashboard.css             # Dashboard styles
│   │   ├── employeeList.css          # Employee list styles
│   │   ├── form.css                  # Form styles
│   │   ├── global.css                # Global styles
│   │   ├── login.css                 # Login page styles
│   │   └── searchFilter.css          # Search/filter styles
│   ├── App.js                        # Main app component with routing
│   ├── index.js                      # React entry point
│   ├── index.css                     # Global styles
│   └── App.css                       # App styles
├── public/
│   ├── index.html                    # HTML template
│   ├── favicon.ico                   # Favicon
│   └── manifest.json                 # PWA manifest
├── package.json                      # Dependencies and scripts
└── README.md                         # This file
```

##  Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Navigate to the Project Directory**
```bash
cd employee-management-system
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start the Development Server**
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`. If port 3000 is in use, you'll be prompted to use another port.

### Build for Production
```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

### Run Tests
```bash
npm test
```

## Authentication

### Login Credentials
- **Demo Mode**: Any non-empty username and password combination will work
- **Example**:
  - Username: `admin`
  - Password: `password123`

### Session Management
- Session is stored in localStorage
- Persists across browser refreshes
- Automatically clears on logout
- Expired sessions redirect to login page

## 📊 Mock Data

The application comes with 5 pre-loaded sample employees:

1. **John Smith** - Male from California - Active
2. **Sarah Johnson** - Female from Texas - Active
3. **Michael Brown** - Male from New York - Active
4. **Emily Davis** - Female from Florida - Inactive
5. **David Wilson** - Male from Washington - Active

All data is stored in localStorage and can be modified through the UI.

## Design Decisions

### 1. **localStorage for Data Persistence**
- Chosen for simplicity and quick prototyping
- No backend server required
- Data persists across sessions
- Can be easily replaced with API calls

### 2. **Context API for State Management**
- Lightweight solution for authentication
- Avoids prop drilling
- Easy to integrate with localStorage
- Sufficient for the application scope

### 3. **CSS-only Styling**
- No external CSS framework dependency
- Lightweight and fast loading
- Custom responsive design
- Easy to customize colors and layouts

### 4. **Modal Components**
- Smooth user experience for forms and confirmations
- Prevents accidental navigation
- Clear visual separation from main content

### 5. **Image Handling**
- Base64 encoding for image storage in localStorage
- Instant preview before save
- Fallback avatar with initials
- No external image hosting required

## Use Cases

1. **Small Business**: Manage employee records for SMBs
2. **HR Teams**: Quick employee data management
3. **Onboarding**: Add new employees to the system
4. **Record Keeping**: Maintain employee information
5. **Reporting**: Print employee lists for documentation

## Data Validation

### Employee Form Validation
- Full Name: Required, non-empty string
- Gender: Must select from dropdown
- DOB: Required, must be in past, age >= 18 years
- State: Must select from US states list
- Image: Optional, supports common image formats
- Status: Checkbox (Active/Inactive)

### Real-time Feedback
- Error messages appear below invalid fields
- Errors clear when user corrects input
- Form submission blocked if validation fails

## Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (480px - 768px)
- Small Mobile (below 480px)

## Known Limitations

1. **Data Storage**: Uses localStorage which has ~5-10MB limit
2. **Single User**: No multi-user support in this version
3. **Image Size**: Large images may affect localStorage performance
4. **Offline Only**: Requires localStorage, works offline

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)


## Development Notes

### Component Architecture
- **Page Components**: Full-page views (Login, Dashboard)
- **Container Components**: State management (Dashboard)
- **Presentational Components**: UI display (EmployeeList, EmployeeForm)
- **Utility Components**: Shared logic (ProtectedRoute)

### State Management Flow
```
AuthContext (Global Auth State)
    ↓
ProtectedRoute (Route Guard)
    ↓
Dashboard (Main Container)
    ↓
Child Components (DashboardSummary, EmployeeList, etc.)
```

### File Upload Handling
- Files are converted to Base64 strings
- Stored directly in localStorage
- No file size restrictions beyond localStorage limit
- Instant preview in component
