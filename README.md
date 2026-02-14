# 💄 Glam Beauty Studio - Premium Makeup & Courses Website

A modern, animated, and fully responsive makeup studio website built with HTML, CSS, and JavaScript. Features beautiful animations, Indian-themed design elements, and comprehensive booking system for appointments and courses.

## 🌟 Features

### Complete Website Sections (14 Sections)
1. **Navigation Bar** - Sticky header with smooth navigation
2. **Hero Section** - Eye-catching introduction with CTA buttons
3. **About Us** - Who We Are section with team information
4. **Who We Are** - Our Story with statistics
5. **Our Mission** - Four core mission cards with icons
6. **Gallery** - Stunning 8-item image gallery with hover effects
7. **Demo Video** - Embedded video showcase
8. **Why Choose Us** - Six reasons to choose our studio
9. **Courses Offered** - Three course tiers (Beginner, Professional, Master)
10. **Appointment & Course Booking** - Side-by-side booking forms
11. **Our Services** - Six service cards with pricing
12. **Google Reviews** - Customer review carousel
13. **Customer Testimonials** - Four testimonial cards
14. **Contact Us** - Complete contact form with info boxes

### 🎨 Design Features
- **Pink/Magenta Color Scheme** - Premium beauty-themed colors (#e91e63, #ff69b4)
- **Beautiful Animations** - AOS (Animate On Scroll) library integration
- **Gradient Effects** - Animated gradient text and backgrounds
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Interactive Elements** - Hover effects, ripple buttons, smooth transitions
- **Dark Theme** - Modern dark background with vibrant accents
- **Indian Aesthetic** - Indian-themed images and cultural elements

### ✨ Interactive Features
- Smooth scrolling navigation
- Form validation and submission
- Responsive sidebar menu
- Counter animations for statistics
- Parallax scrolling effects
- Ripple effect on buttons
- Image zoom effects on hover
- Active link highlighting

## 📁 File Structure

```
Makeup-Studio/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete CSS styling
├── app.js              # JavaScript for interactivity
└── README.md           # This file
```

## 🚀 Getting Started

### Requirements
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation needed
- Works offline after initial load

### How to Run
1. Open `index.html` in your web browser
2. Or use VS Code's Live Server extension:
   - Right-click `index.html`
   - Select "Open with Live Server"

## 📱 Responsive Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎯 Sections Overview

### 1. Navigation Bar
- Fixed header with smooth gradient background
- Logo with animated glow effect
- Navigation links with underline animation
- Social media icons
- Mobile-friendly hamburger menu

### 2. Hero Section
- Full-screen hero with engaging copy
- Featured image/photo
- Call-to-action buttons
- Animated scroll indicator

### 3. About Us & Who We Are
- Company story and background
- Team image with hover effects
- Three statistics cards with counter animations
- Smooth fade-in animations

### 4. Our Mission
- Four mission statement cards
- Icon and description for each
- Hover lift animations
- Mission-focused content

### 5. Gallery
- 8 beauty-related images
- Grid layout with overlay effects
- Image zoom on hover
- Overlay labels

### 6. Demo Video
- Video player with controls
- Video info below
- Professional styling

### 7. Why Choose Us
- Six benefit cards with icons
- Bounce animations on icons
- Hover elevation effects

### 8. Courses
- Three course tiers with different prices
- Course duration labels
- Featured "popular" badge on middle course
- Course features with checkmarks
- Enroll buttons

### 9. Booking Section
- **Left Side**: Appointment booking form
  - Name, phone, email fields
  - Service selection dropdown
  - Date and time pickers
  
- **Right Side**: Course enrollment form
  - Name, phone, email fields
  - Course selection dropdown
  - Experience level selection
  - Batch time selection

### 10. Services
- Six service cards
- Service icons
- Pricing information
- Hover effects

### 11. Google Reviews
- Four review cards
- Star ratings
- Customer names
- Verification badges

### 12. Customer Testimonials
- Four testimonial cards
- Customer photos
- Roles and positions
- Testimonial text

### 13. Contact Us
- Contact information boxes (Phone, Email, Address)
- Social media links
- Contact form (Name, Email, Subject, Message)
- Side-by-side layout

### 14. Footer
- Copyright information
- Footer links
- Social media icons

## 🎨 Customization Guide

### Change Colors
Edit the primary color in `style.css`:
```css
/* Current: Pink/Magenta */
color: #e91e63;
background: linear-gradient(135deg, #e91e63, #ff69b4);

/* Or use your preferred colors */
```

### Add Your Images
Replace image URLs in `index.html`:
```html
<!-- Find these lines and replace with your images -->
<img src="https://images.unsplash.com/photo-XXXXX" alt="">
```

### Update Contact Information
Edit the contact section in `index.html`:
```html
<p>+91 98765 43210</p>  <!-- Your phone -->
<p>info@glambeauty.com</p>  <!-- Your email -->
<p>123 Beauty Lane, Delhi</p>  <!-- Your address -->
```

### Modify Course Details
Update course names, prices, and features in the courses section:
```html
<div class="course-price">₹5,000</div>
<li><i class='bx bxs-check-circle'></i> Feature Name</li>
```

## 📦 External Libraries

1. **AOS (Animate On Scroll)** - For scroll animations
   - CDN: `https://unpkg.com/aos@next/dist/aos.js`

2. **Boxicons** - For beautiful icons
   - CDN: `https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css`

3. **Swiper** - For carousel functionality (optional)
   - CDN: `https://cdn.jsdelivr.net/npm/swiper@9/swiper-bundle.min.js`

## 🎯 Form Integration

### Appointment Booking
Currently shows success message. To integrate with backend:
```javascript
// In app.js, modify the appointment form handler
appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Send to your backend API
    fetch('your-api-endpoint', {
        method: 'POST',
        body: JSON.stringify(formData)
    });
});
```

### Course Enrollment
Similar to appointment booking, integrate with your enrollment system.

### Contact Form
Connect with your email service (Gmail, SendGrid, etc.).

## 🔧 JavaScript Functions

### `showSuccessMessage(message)`
Displays animated success notification

### `animateCounter(element, target, duration)`
Animates number counting from 0 to target

### `createRipple(event)`
Adds ripple effect on button clicks

### Active Navigation Updates
Automatically highlights active section in navigation

## 🎬 Animations Used

- **Fade In/Out** - Content appearing/disappearing
- **Slide Left/Right** - Hero section animations
- **Zoom In** - Card hover effects
- **Bounce** - Icon animations
- **Gradient Shift** - Animated gradient backgrounds
- **Glow Pulse** - Logo glow effect
- **Counter** - Number animations
- **Parallax** - Background movement on scroll

## 📱 Mobile Optimization

- Hamburger menu for mobile devices
- Touch-friendly buttons and forms
- Responsive text sizes
- Single column layouts on mobile
- Optimized images for faster loading

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

Free to use and modify. Includes sample content and images from Unsplash.

## 🤝 Support

For customization, additional features, or integration help, modify the files directly or extend the functionality.

## ✨ Future Enhancement Ideas

- Backend integration for bookings
- Payment gateway (Razorpay, Stripe)
- Testimonial submission form
- Photo upload for gallery
- Email notifications
- Admin dashboard
- Blog section
- Before/After gallery
- Virtual consultation booking
- Membership plans

## 📸 Image Credits

Images sourced from Unsplash - Free high-quality images:
- Beauty and makeup photography
- Professional studio shots
- Portrait photography

## 🎉 Features Summary

✅ 14 complete sections
✅ Responsive design
✅ Beautiful animations
✅ Form integration ready
✅ Mobile friendly
✅ Dark theme
✅ Indian-themed design
✅ Appointment booking
✅ Course enrollment
✅ Contact system
✅ Reviews & testimonials
✅ Services showcase
✅ Gallery display
✅ Video integration

---

**Made with ❤️ for Glam Beauty Studio**
