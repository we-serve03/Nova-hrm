# 🎨 Makeup Studio - Customization Guide

## Easy Configuration for Your Business

This guide helps you quickly customize the website with your business details.

---

## 🏷️ Step 1: Update Business Name & Logo

### File: `index.html` (Around Line 23)

**Find:**
```html
<h2><span style="color: #e91e63;">Glam</span> Beauty</h2>
```

**Replace with:**
```html
<h2><span style="color: #e91e63;">Your</span> Studio Name</h2>
```

### Replace Throughout:
- Line 7: `<title>Glam Beauty Studio - Premium Makeup & Courses</title>`
  - Change to your studio name

---

## 📞 Step 2: Update Contact Information

### Phone Numbers
**Find (Around Line 825):**
```html
<a href="#"><i class='bx bxs-phone'></i> +91 98765 43210</a>
<a href="#"><i class='bx bxl-telegram' ></i> +91 87654 32109</a>
```

**Replace with your phone numbers:**
```html
<a href="#"><i class='bx bxs-phone'></i> +91 YOUR-NUMBER-1</a>
<a href="#"><i class='bx bxl-telegram' ></i> +91 YOUR-NUMBER-2</a>
```

### Email Address
**Find (Around Line 827):**
```html
<p>info@glambeauty.com</p>
<p>bookings@glambeauty.com</p>
```

**Replace:**
```html
<p>your.email@yourstudio.com</p>
<p>bookings@yourstudio.com</p>
```

### Physical Address
**Find (Around Line 832):**
```html
<p>123 Beauty Lane,</p>
<p>Delhi, India - 110001</p>
```

**Replace:**
```html
<p>Your Studio Address,</p>
<p>Your City, State - PIN Code</p>
```

---

## 💰 Step 3: Update Course Pricing & Details

### Course 1: Beginner Makeup
**Find (Around Line 590):**
```html
<div class="course-price">₹5,000</div>
<span class="course-duration">4 Weeks</span>
```

**Modify as needed:**
```html
<div class="course-price">₹YOUR-PRICE</div>
<span class="course-duration">YOUR-DURATION</span>
```

**Update features:**
```html
<li><i class='bx bxs-check-circle'></i> Your Feature 1</li>
<li><i class='bx bxs-check-circle'></i> Your Feature 2</li>
```

### Course 2: Professional Makeup
**Find (Around Line 620):**
Similar to above, change price, duration, and features

### Course 3: Master Course
**Find (Around Line 650):**
Similar to above, change price, duration, and features

---

## 💄 Step 4: Update Services & Pricing

### Service 1: Bridal Makeup
**Find (Around Line 710):**
```html
<h3>Bridal Makeup</h3>
<p>Complete bridal package with pre-wedding preparation...</p>
<span class="service-price">₹3,000+</span>
```

**Modify as needed**

### All 6 Services (Lines 705-760)
- Bridal Makeup
- Party Makeup
- Daily Makeup
- Eye Makeup
- HD & Airbrush Makeup
- Skin Treatment

Update each with your own descriptions and pricing

---

## 📸 Step 5: Replace Images

### Hero Section Image
**Find (Around Line 103):**
```html
<img src="https://images.unsplash.com/photo-1487412912498-71e410b1cfb2?w=500&h=600&fit=crop" alt="Beauty Professional">
```

**Replace with your image URL or local image:**
```html
<img src="your-image-url.jpg" alt="Beauty Professional">
```

### Who We Are Image
**Find (Around Line 160):**
```html
<img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&h=600&fit=crop" alt="Our Team">
```

**Replace similarly**

### Gallery Images (8 Images)
**Find (Around Lines 240-310):**
All 8 gallery images can be replaced. Update URLs:
```html
<img src="https://images.unsplash.com/photo-1631224875754-f0bf1f8e9f0b?w=400&h=400&fit=crop" alt="Bridal Makeup">
```

---

## 👥 Step 6: Update Testimonials

### Testimonial 1
**Find (Around Line 796):**
```html
<img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces" alt="Customer">
<h4>Sneha Singh</h4>
<p class="testimonial-role">Bride - 2024</p>
<p class="testimonial-text">"I can't thank the team enough..."</p>
```

**Update with real customer testimonials**

### Update All 4 Testimonials
Similarly update the other 3 testimonials (around lines 805, 815, 825)

---

## ⭐ Step 7: Update Google Reviews

### Review 1
**Find (Around Line 778):**
```html
<div class="review-card">
    <div class="review-stars">★★★★★</div>
    <p>"Best makeup studio in the city!..."</p>
    <p class="reviewer-name">- Priya Sharma</p>
    <small>Verified Customer</small>
</div>
```

**Update with real reviews**

### Update All 4 Reviews
Similarly update the other 3 reviews (around lines 785, 792, 799)

---

## 🎨 Step 8: Change Color Scheme (Optional)

### Edit `style.css`

**Find all instances of:**
```css
#e91e63   /* Primary Pink */
#ff69b4   /* Hot Pink */
```

**Replace with your colors:**
```css
#your-color   /* New color */
#your-color2  /* New color */
```

### Example: Change to Blue Theme
```css
/* Old Pink */
#e91e63 → #2196F3 (Blue)
#ff69b4 → #64B5F6 (Light Blue)
```

---

## ✏️ Step 9: Update Hero Section Text

### Hero Title
**Find (Around Line 95):**
```html
<h1>Enhance Your <span class="gradient">Natural Beauty</span> With <span class="gradient">Expert Care</span></h1>
```

**Replace:**
```html
<h1>Your Title <span class="gradient">Here</span> With <span class="gradient">Expert Service</span></h1>
```

### Hero Description
**Find (Around Line 97):**
```html
<p>Experience professional makeup artistry, skincare treatments, and comprehensive beauty courses...</p>
```

**Replace with your description**

---

## 🔗 Step 10: Update Links (Optional)

### Social Media Links
**Find (Around Lines 32-35):**
```html
<p><i class='bx bxl-instagram'></i></p>
<p><i class='bx bxl-facebook'></i></p>
<p><i class='bx bxl-whatsapp'></i></p>
```

**Make them clickable:**
```html
<a href="https://instagram.com/yourstudio"><i class='bx bxl-instagram'></i></a>
<a href="https://facebook.com/yourstudio"><i class='bx bxl-facebook'></i></a>
<a href="https://wa.me/919876543210"><i class='bx bxl-whatsapp'></i></a>
```

### Footer Links
**Find (Around Line 860):**
```html
<a href="#">Privacy Policy</a>
<a href="#">Terms & Conditions</a>
<a href="#">About Us</a>
```

**Update to link to your pages**

---

## 📝 Step 11: Update Footer

### Copyright Year
**Find (Around Line 863):**
```html
<h1>©️ 2025, Glam Beauty Studio. Made with ❤️ for Beautiful You</h1>
```

**Update with:**
```html
<h1>©️ 2025, Your Studio Name. Made with ❤️ for Beautiful You</h1>
```

---

## 📊 Step 12: Update Statistics

### Who We Are Stats
**Find (Around Line 175):**
```html
<div class="stat-item">
    <h3>500+</h3>
    <p>Happy Clients</p>
</div>
<div class="stat-item">
    <h3>50+</h3>
    <p>Certified Artists</p>
</div>
<div class="stat-item">
    <h3>1000+</h3>
    <p>Students Trained</p>
</div>
```

**Update with your actual numbers:**
```html
<div class="stat-item">
    <h3>YOUR-NUMBER+</h3>
    <p>Happy Clients</p>
</div>
```

---

## 🎥 Step 13: Update Demo Video

### Replace Video URL
**Find (Around Line 330):**
```html
<video 
    width="100%" 
    height="auto" 
    controls 
    poster="https://images.unsplash.com/photo-1487412912498-71e410b1cfb2?w=800&h=450&fit=crop">
    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
</video>
```

**Update with your video URL:**
```html
<source src="https://your-video-url.mp4" type="video/mp4">
```

### Add Video Thumbnail:
```html
poster="https://your-image-url.jpg"
```

---

## 🚀 Step 14: Test Your Changes

### Use Browser DevTools
- Right-click → Inspect (or F12)
- Check for any errors in Console
- Test responsive design

### Test on Different Devices
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

### Test Forms
- Try booking appointment
- Try course enrollment
- Try contact form

---

## 📋 Complete Customization Checklist

- [ ] Updated business name
- [ ] Updated phone numbers
- [ ] Updated email addresses
- [ ] Updated physical address
- [ ] Updated course prices
- [ ] Updated course durations
- [ ] Updated course features
- [ ] Updated service descriptions
- [ ] Updated service pricing
- [ ] Replaced all images
- [ ] Updated testimonials
- [ ] Updated reviews
- [ ] Updated hero title and description
- [ ] Updated statistics
- [ ] Updated demo video
- [ ] Updated social media links
- [ ] Updated footer information
- [ ] Tested on mobile
- [ ] Tested all forms
- [ ] Verified all links work

---

## 💡 Pro Tips

1. **Image Optimization**: Compress images before uploading for faster loading
2. **Mobile First**: Always test on mobile devices
3. **Colors**: Use online color pickers to find perfect colors
4. **Content**: Keep descriptions concise and compelling
5. **Contact**: Make sure contact info is correct and up-to-date
6. **Forms**: Test all forms before going live
7. **Links**: Verify all links work properly
8. **SEO**: Add meta descriptions for better search results

---

## 🔧 Advanced Customization

### Add New Section
1. Copy an existing section HTML
2. Paste above `</div>` closing tag
3. Style in CSS (add new class)
4. Update styles as needed

### Connect to Backend
1. Update form endpoints in `app.js`
2. Use Formspree, Firebase, or your backend
3. Test thoroughly before going live

### Add More Gallery Images
1. Duplicate a gallery-item div
2. Update image URL
3. Update overlay text
4. CSS handles the rest automatically

---

## ⚡ Quick Reference

| Section | Line # | Key Elements |
|---------|--------|--------------|
| Hero | 85-108 | Title, Image, Buttons |
| About | 160-200 | Story, Stats |
| Courses | 590-680 | Price, Duration, Features |
| Services | 705-760 | Name, Description, Price |
| Testimonials | 795-830 | Photo, Name, Text |
| Contact | 825-875 | Phone, Email, Address |
| Footer | 860-875 | Copyright, Links |

---

## 🆘 Troubleshooting

### Images not showing?
- Check URL is correct
- Verify image exists at that URL
- Try different image URL

### Forms not working?
- Check form IDs match JavaScript
- Verify input names are correct
- Check browser console for errors

### Styling looks wrong?
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh page (Ctrl+F5)
- Check CSS file is linked correctly

### Animations not playing?
- Verify AOS library is loaded
- Check internet connection
- Test on different browser

---

## 📞 Support

For detailed help on any section, refer to:
1. README.md - General information
2. QUICK_START.md - Getting started
3. HTML comments in index.html
4. CSS comments in style.css

---

**Your Makeup Studio Website is Ready to Shine! ✨**

Follow these steps to customize it for your business.
