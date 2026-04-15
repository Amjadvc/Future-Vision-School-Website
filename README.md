# Future Vision School Website

A modern, responsive school website built with React 19, featuring multi-language support, dark mode, and comprehensive student registration system.

## Features

### Core Features

- **Multi-language Support**: English and Arabic with RTL support
- **Dark Mode**: System preference detection with manual toggle
- **Responsive Design**: Optimized for all devices with mobile-first approach
- **Progressive Web App**: Fast loading with Vite build optimization

### Pages & Navigation

- **Home**: Landing page with school overview
- **About**: School mission and values
- **Academic Programs**: Detailed program information
- **Gallery**: Photo galleries
- **Contact**: Contact form and information
- **Student Registration**: Multi-step registration with OTP verification
- **Required Documents**: KG and Elementary requirements
- **Legal Pages**: Privacy Policy and Terms of Service

### Authentication & Registration

- **Email Verification**: OTP-based email verification
- **Phone Validation**: Phone number normalization
- **Multi-step Form**: React Hook Form with Zod validation

### UI/UX Features

- **Component Library**: Shadcn/ui components
- **Animations**: Framer Motion for smooth transitions
- **Carousels**: Swiper.js for image galleries
- **Loading States**: React Query for async operations
- **Form Validation**: Comprehensive error handling

## Technologies

### Frontend Stack

- **React 19** - Latest React with concurrent features
- **Vite 7** - Lightning fast build tool
- **TailwindCSS 4.2** - Utility-first CSS framework
- **React Router 7** - Client-side routing
- **React Query** - Server state management

### UI & Styling

- **Shadcn/ui** - Modern component library
- **Lucide React** - Icon library
- **Framer Motion** - Animation library
- **Swiper** - Carousel/slider library
- **Class Variance Authority** - Component variant management

### Forms & Validation

- **React Hook Form 7** - Form state management
- **Zod 4** - TypeScript-first validation
- **@hookform/resolvers** - Form validation integration

### Internationalization

- **i18next** - Internationalization framework
- **react-i18next** - React integration
- **Language Detection** - Browser and localStorage detection

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Path Aliases** - `@/` for clean imports
- **Hot Module Replacement** - Fast development

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd future-vision-school

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Project Structure

```
src/
app/                 # App configuration and routing
components/          # Reusable UI components
  layout/         # Layout components
  sections/       # Page sections
  ui/            # UI component library
features/           # Feature-based modules
  auth/          # Authentication system
  contact-form/  # Contact functionality
  gallery/       # Gallery features
  student-registration/ # Registration flow
hooks/             # Custom React hooks
i18n/              # Internationalization
pages/             # Page components
context/           # React contexts
data/              # Static data
```

## Custom Hooks

### `useMobileMenu`

Manages mobile navigation menu state with open/close/toggle functionality.

### `useOutsideClick`

Detects clicks outside a component, useful for dropdowns and modals.

### `useDarkMode`

Handles dark mode state with localStorage persistence and system preference detection.

### `useAuthVerification`

Comprehensive authentication hook managing OTP verification, phone validation, and student registration.

### `useLanguage`

Language switching functionality with localStorage persistence.

## Internationalization

The application supports English and Arabic languages:

- **RTL Support**: Proper Arabic layout handling
- **Dynamic Language Switching**: No page reload required
- **Persistent Selection**: Language preference saved in localStorage

## Responsive Design

- **Mobile-First**: Progressive enhancement approach
- **Breakpoints**: Tailwind's responsive breakpoints
- **Performance**: Lazy loading for images and components

## Security Features

- **Input Validation**: Zod schema validation
- **OTP Verification**: Secure email verification
- **Data Sanitization**: Phone number normalization

## Performance Optimizations

- **Code Splitting**: Lazy loading for routes
- **Tree Shaking**: Unused code elimination
- **Image Optimization**: Responsive images
- **Bundle Analysis**: Optimized dependency management

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Contact

For any inquiries, please visit our contact page or reach out through the provided channels.
