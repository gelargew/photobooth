# Photobooth Project Development Rules

## Core Technologies & Standards

### 1. Package Management
- **Use npm** for all package management operations
- Always commit `package-lock.json` to ensure consistent dependency versions
- Use `npm ci` for production builds to ensure exact dependency matching

### 2. Language & Type Safety
- **Use TypeScript** for all source code (`.ts`, `.tsx` files)
- Maintain strict TypeScript configuration for better code quality
- Use proper type definitions for all functions, components, and variables

### 3. Build Target
- **Target Windows x64** architecture for all builds
- Use Electron Forge for packaging and distribution
- Generate Windows installer (`.exe`) as primary distribution format

### 4. CSS & Responsive Design
- **Always use viewport units** (`vw`, `vh`, `vmin`, `vmax`) for responsive design
- Maintain consistent aspect ratio across all screen sizes
- Use CSS Grid or Flexbox with viewport-relative sizing
- Avoid fixed pixel values for layout dimensions

## Additional Recommended Rules

### 5. Code Organization
- Keep components in `/src/components/` directory
- Use descriptive file and component names
- Implement proper separation of concerns (UI, logic, styling)

### 6. Error Handling
- Always implement proper error boundaries in React components
- Provide user-friendly error messages
- Log detailed errors to console for debugging

### 7. Performance
- Use React hooks efficiently (avoid unnecessary re-renders)
- Implement proper cleanup for media streams and event listeners
- Optimize bundle size for faster app startup

### 8. Security
- Configure proper Electron security settings
- Handle user permissions (webcam, microphone) gracefully
- Validate all user inputs

### 9. Testing
- Test application functionality before each build
- Verify webcam permissions and media access
- Test on different screen resolutions to ensure viewport scaling

### 10. Version Control
- Use meaningful commit messages
- Keep `.gitignore` updated for build artifacts
- Tag releases for distribution builds

## Development Workflow

1. **Development**: `npm run start` for live development
2. **Building**: `npm run build` for production packaging
3. **Distribution**: Generated installer in `/out/make/` directory
4. **Dependencies**: Use `npm install` for adding new packages

## CSS Viewport Guidelines

```css
/* Good: Viewport-relative sizing */
.container {
  width: 90vw;
  height: 80vh;
  font-size: 2vw;
}

/* Avoid: Fixed pixel values for layout */
.container {
  width: 800px;  /* ❌ */
  height: 600px; /* ❌ */
}
```

---

*These rules ensure consistent, maintainable, and scalable development for the photobooth application.*