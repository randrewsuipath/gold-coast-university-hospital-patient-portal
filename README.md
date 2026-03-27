# Gold Coast University Hospital Patient Portal

A secure, professional patient portal for Gold Coast University Hospital that enables patients to manage their healthcare journey digitally. Built with React, TypeScript, and the UiPath SDK, this application provides SMS-based authentication, comprehensive personal health information management, medical document uploads, appointment scheduling, and real-time updates.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/randrewsuipath/gold-coast-university-hospital-patient-portal)

## Overview

The GCUH Patient Portal is a modern web application designed to streamline patient interactions with the hospital. Patients can securely access their health information, manage appointments, upload medical documents, and update personal details—all through an intuitive, professional interface that prioritizes information density and efficient workflows.

## Key Features

- **SMS Authentication** - Secure, password-free login using SMS verification codes
- **Dashboard Overview** - Information-dense homepage with upcoming appointments, recent uploads, and pending actions
- **Appointment Management** - View, reschedule, and cancel appointments with available time slot selection
- **Medical Document Management** - Upload, categorize, and manage referrals, test results, insurance documents, and more
- **Personal Information Management** - Update demographics, contact details, Medicare information, medical history, and emergency contacts
- **Medications Tracking** - Comprehensive medication list with add/edit/remove functionality
- **Real-time Updates** - Instant UI updates with localStorage persistence for demo continuity
- **Responsive Design** - Professional healthcare SaaS aesthetic optimized for all device sizes

## Technology Stack

### Frontend
- **React 18** - Modern UI library with hooks and concurrent features
- **TypeScript** - Type-safe development with full IntelliSense support
- **Vite** - Lightning-fast build tool and dev server
- **React Router 6** - Client-side routing and navigation
- **Tailwind CSS 4** - Utility-first CSS framework with custom design system

### UI Components
- **shadcn/ui** - High-quality, accessible React components built on Radix UI
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful, consistent icon library
- **Framer Motion** - Smooth animations and transitions
- **Recharts** - Composable charting library for data visualization

### State Management & Forms
- **Zustand** - Lightweight, scalable state management
- **React Hook Form** - Performant form validation and handling
- **Zod** - TypeScript-first schema validation

### UiPath Integration
- **@uipath/uipath-typescript** - Official UiPath SDK for OAuth authentication and API integration

### Deployment
- **Cloudflare Pages** - Global CDN with edge computing capabilities
- **Cloudflare Workers** - Serverless functions at the edge

## Prerequisites

- **Bun** 1.0 or higher ([installation guide](https://bun.sh/docs/installation))
- **Git** for version control
- **UiPath Cloud Account** with appropriate OAuth credentials

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gcuh-patient-portal
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Configure environment variables**
   
   Copy the `.env` file and update with your UiPath credentials:
   ```bash
   cp .env .env.local
   ```
   
   Update the following variables in `.env.local`:
   ```env
   VITE_UIPATH_BASE_URL=https://api.uipath.com
   VITE_UIPATH_ORG_NAME=your-org-name
   VITE_UIPATH_TENANT_NAME=your-tenant-name
   VITE_UIPATH_CLIENT_ID=your-client-id
   VITE_UIPATH_SCOPE=OR.Administration.Read OR.Assets.Read OR.Execution.Read OR.Folders OR.Jobs OR.Queues.Read OR.Tasks PIMS Traces.Api DataFabric.Data.Read DataFabric.Data.Write DataFabric.Schema.Read
   ```

4. **Run the development server**
   ```bash
   bun run dev
   ```
   
   The application will be available at `http://localhost:3000`

## Development

### Available Scripts

- `bun run dev` - Start development server with hot module replacement
- `bun run build` - Build production-ready application
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint for code quality checks

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── layout/         # Layout components (AppLayout, etc.)
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx     # Authentication hook with UiPath SDK
│   └── use-theme.ts    # Theme management hook
├── pages/              # Application pages/routes
│   └── HomePage.tsx    # Main application entry point
├── lib/                # Utility functions and helpers
└── index.css           # Global styles and Tailwind configuration
```

### Authentication Flow

The application uses OAuth 2.0 authentication via the UiPath SDK:

1. User clicks login → `sdk.initialize()` redirects to UiPath OAuth consent page
2. User grants consent → UiPath redirects back with authorization code
3. SDK automatically exchanges code for access token
4. Token is stored in `sessionStorage` and refreshed automatically
5. All API calls use the authenticated SDK instance

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add route in `src/main.tsx`:
   ```tsx
   <Route path="/your-path" element={<YourPage />} />
   ```
3. Update navigation in `src/components/app-sidebar.tsx`

### Styling Guidelines

- Use Tailwind utility classes for styling
- Follow the healthcare SaaS aesthetic: neutral colors (gray-50 to gray-900) with medical blue (#0066CC) for primary actions
- Prefer tables for data display with compact padding (`px-3 py-2`)
- Use shadcn/ui components for consistent UI patterns
- Maintain information density—avoid excessive whitespace

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/randrewsuipath/gold-coast-university-hospital-patient-portal)

#### Manual Deployment

1. **Build the application**
   ```bash
   bun run build
   ```

2. **Deploy to Cloudflare Pages**
   ```bash
   npx wrangler pages deploy dist
   ```

3. **Configure environment variables in Cloudflare Dashboard**
   - Navigate to your Pages project → Settings → Environment variables
   - Add all `VITE_*` variables from your `.env` file
   - Redeploy to apply changes

#### Automatic Deployment

Connect your Git repository to Cloudflare Pages for automatic deployments:

1. Go to Cloudflare Dashboard → Pages → Create a project
2. Connect your Git repository (GitHub/GitLab)
3. Configure build settings:
   - **Build command**: `bun run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`
4. Add environment variables in the dashboard
5. Deploy—future commits will trigger automatic builds

### Environment Variables for Production

Ensure these variables are set in your Cloudflare Pages environment:

- `VITE_UIPATH_BASE_URL` - UiPath API base URL
- `VITE_UIPATH_ORG_NAME` - Your UiPath organization name
- `VITE_UIPATH_TENANT_NAME` - Your UiPath tenant name
- `VITE_UIPATH_CLIENT_ID` - OAuth client ID
- `VITE_UIPATH_REDIRECT_URI` - OAuth redirect URI (auto-detected if not set)
- `VITE_UIPATH_SCOPE` - Required OAuth scopes

## Usage

### SMS Authentication (Demo)

The application includes a mock SMS authentication flow for demonstration:

1. Enter any phone number on the login screen
2. Use verification code `123456` to authenticate
3. Access the patient portal dashboard

**Note**: Production deployment requires integration with a real SMS gateway service.

### Managing Appointments

1. Navigate to the Appointments page from the sidebar
2. View upcoming and past appointments in table format
3. Click "Reschedule" to select a new time slot
4. Click "Cancel" to cancel an appointment with a reason

### Uploading Documents

1. Click "Upload Document" from the top navigation or Documents page
2. Drag and drop files or click to browse
3. Select document type (Referral, Test Result, Insurance, Other)
4. Add optional notes and upload
5. Documents appear immediately in the categorized tables

### Updating Personal Information

1. Navigate to Personal Information page
2. Edit any field in the comprehensive form sections:
   - Demographics (name, DOB, gender)
   - Contact (address, phone, email, emergency contact)
   - Medicare & Insurance (Medicare number, expiry, private insurance)
   - Medical History (allergies, conditions, blood type)
3. Click "Save Changes" to persist updates

### Managing Medications

1. Navigate to Medications page
2. View current medications in detailed table
3. Click "Add Medication" to add new entries
4. Edit or mark medications as discontinued
5. All changes persist in localStorage

## Data Persistence

The application uses browser `localStorage` for demo purposes:

- Patient data persists across sessions
- Authentication state stored in `sessionStorage`
- All CRUD operations update localStorage immediately
- Data cleared only on explicit logout or browser data clearing

**Production Note**: Replace localStorage with secure backend API calls and encrypted database storage for HIPAA compliance.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Considerations

This is a demonstration application. For production deployment:

- Implement real SMS gateway integration (Twilio, AWS SNS, etc.)
- Replace localStorage with encrypted backend storage
- Add HIPAA-compliant audit logging
- Implement proper session management and token rotation
- Add rate limiting and CSRF protection
- Conduct security audit and penetration testing
- Implement proper Medicare number validation via API
- Add file type restrictions and virus scanning for uploads
- Use secure blob storage for medical documents

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or contributions, please open an issue in the GitHub repository.

---

**Built with ❤️ using React, TypeScript, and UiPath SDK**