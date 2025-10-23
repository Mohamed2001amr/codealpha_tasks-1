# Image Gallery

A beautiful, responsive image gallery built with HTML, CSS, and JavaScript featuring modern design, smooth animations, and interactive functionality.

## Features

### ✨ Core Features
- **Responsive Grid Layout** - Automatically adapts to different screen sizes
- **Interactive Lightbox** - Full-screen image viewing with smooth transitions
- **Navigation Controls** - Previous/Next buttons with keyboard and touch support
- **Image Filtering** - Filter images by categories (All, Nature, City, Abstract, Portrait)
- **Hover Effects** - Smooth animations and visual feedback
- **Mobile Optimized** - Touch gestures and responsive design

### 🎨 Design Features
- **Modern UI** - Gradient backgrounds and glassmorphism effects
- **Smooth Animations** - CSS transitions and keyframe animations
- **Loading States** - Visual feedback during image loading
- **Error Handling** - Graceful fallbacks for failed image loads
- **Accessibility** - Keyboard navigation and semantic HTML

### 📱 Responsive Design
- **Desktop** - Multi-column grid layout
- **Tablet** - Optimized grid for medium screens
- **Mobile** - Single column layout with touch-friendly controls

## Usage

1. Open `index.html` in your web browser
2. Click on any image to open the lightbox view
3. Use the filter buttons to view specific categories
4. Navigate through images using:
   - Previous/Next buttons
   - Keyboard arrows (← →)
   - Touch gestures (swipe left/right)
   - Escape key to close lightbox

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding New Images
Edit the `imageData` array in `script.js`:

```javascript
const imageData = [
    {
        id: 1,
        src: 'path/to/your/image.jpg',
        title: 'Image Title',
        description: 'Image description',
        category: 'nature' // or 'city', 'abstract', 'portrait'
    },
    // ... more images
];
```

### Adding New Categories
1. Add new filter button in `index.html`
2. Update the `imageData` with new category values
3. The filtering will work automatically

### Styling Customization
- Modify colors in `styles.css`
- Adjust grid layout by changing `grid-template-columns`
- Customize animations by editing CSS transitions

## Performance Features

- **Lazy Loading** - Images load as they come into view
- **Optimized Images** - Uses Unsplash API with size parameters
- **Smooth Animations** - Hardware-accelerated CSS transitions
- **Efficient Filtering** - Client-side filtering for fast response

## Browser Compatibility

The gallery uses modern CSS features and JavaScript ES6+. For older browsers, consider adding polyfills for:
- CSS Grid
- Intersection Observer API
- ES6 features (arrow functions, const/let, template literals)

## License

This project is open source and available under the MIT License.
