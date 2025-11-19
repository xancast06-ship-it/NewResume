# Xander Castillo - Resume Website

A professional resume website built with React, TypeScript, and Tailwind CSS.

## Features

- Modern, responsive design
- Clean typography with Inter and JetBrains Mono fonts
- Sections for Education, Technical Skills, Experience, and Leadership
- SEO optimized with meta tags
- Professional color scheme suitable for tech industry

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Build Tool**: Vite
- **UI Components**: Shadcn/UI with Radix UI primitives
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type check with TypeScript

## WebStorm IDE Setup

This project is fully compatible with WebStorm IDE. Follow these steps:

### Opening the Project

1. Open WebStorm
2. Select **File → Open** and choose the project folder
3. WebStorm will automatically detect the project configuration

### Configuration

WebStorm will automatically:
- Recognize the TypeScript configuration (`tsconfig.json`)
- Set up path aliases (`@/*` and `@shared/*`)
- Enable code completion for all dependencies
- Configure the Node.js interpreter

### Running the Development Server

**Option 1: Using npm Scripts Panel**
1. Open the **npm** panel (View → Tool Windows → npm)
2. Double-click on `dev` to start the development server

**Option 2: Using Run Configuration**
1. Click **Add Configuration** (top-right)
2. Click **+** → **npm**
3. Set:
   - Name: `Dev Server`
   - Command: `run`
   - Scripts: `dev`
4. Click **OK** and then click the **Run** button

### Recommended WebStorm Settings

1. **Enable ESLint** (if you add it later):
   - Settings → Languages & Frameworks → JavaScript → Code Quality Tools → ESLint

2. **Enable Prettier** (if you add it later):
   - Settings → Languages & Frameworks → JavaScript → Prettier

3. **TypeScript Version**:
   - Settings → Languages & Frameworks → TypeScript
   - Ensure "TypeScript Language Service" is enabled
   - Use TypeScript version from `node_modules`

### Path Aliases

The project uses path aliases that WebStorm recognizes automatically:
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`

These are configured in `tsconfig.json` and WebStorm will provide full IntelliSense support.

### Debugging

To debug in WebStorm:
1. Set breakpoints in your TypeScript files
2. Use the **JavaScript Debug** configuration
3. The browser will open automatically with debugging enabled

## Project Structure

```
.
├── client/              # Frontend React application
│   ├── public/         # Static assets
│   └── src/
│       ├── components/ # React components
│       ├── hooks/      # Custom React hooks
│       ├── lib/        # Utility functions
│       ├── pages/      # Page components
│       └── App.tsx     # Main app component
├── server/             # Backend Express server
│   ├── index.ts       # Server entry point
│   ├── routes.ts      # API routes
│   └── storage.ts     # Storage interface
├── shared/            # Shared types and schemas
│   └── schema.ts      # Database schemas and types
└── package.json       # Project dependencies
```

## Deployment

To build for production:

```bash
npm run build
```

This creates optimized production files in the `dist` folder.

To run the production build:

```bash
npm run start
```

## Customization

### Updating Resume Information

Edit the data in `client/src/pages/Home.tsx` to update:
- Personal information (name, contact details)
- Education details
- Technical skills
- Work experience
- Leadership experience

### Styling

The project uses Tailwind CSS with custom design tokens defined in:
- `client/src/index.css` - Color scheme and design tokens
- `tailwind.config.ts` - Tailwind configuration

### Adding New Sections

1. Create a new component in `client/src/components/`
2. Import and use it in `client/src/pages/Home.tsx`

## License

MIT

## Contact

Xander Castillo
- Email: Xancast06@gmail.com
- Phone: 718.501.3321
- Location: San Antonio, TX
