# Attendency - AI-Powered Attendance Management System

> **Intelligent face recognition for effortless attendance tracking**

An AI-powered web application that automatically marks student attendance using face recognition from classroom photos or videos.

## ✨ Features

- 🤖 **Automatic Face Detection** - Powered by face-api.js with SSD MobileNetV1
- 🎯 **High Accuracy Recognition** - 128-dimensional face embeddings with FaceNet
- 📸 **Smart Photo Processing** - Auto-crops and focuses on faces
- 💾 **Offline-First** - All data stored locally in IndexedDB
- 📊 **Comprehensive Reports** - Class-wise, date-wise, and student-wise analytics
- 🎨 **Modern UI** - Dark mode with glassmorphism and smooth animations
- ⚡ **Fast Processing** - Browser-based GPU acceleration

## 🚀 Quick Start

### 1. Open the App
Simply open `index.html` in a modern web browser (Chrome, Firefox, Edge recommended).

No installation, no server setup, no dependencies to install!

### 2. Test Face Recognition
Click **"Start Testing"** on the home page to validate face detection:
- Upload test photos
- See real-time face detection with bounding boxes
- Test face matching accuracy

### 3. Register Students
Click **"Manage Students"** to add students:
- Fill in student details (name, roll number, class, DOB)
- Upload a clear photo with visible face
- System automatically detects and crops the face
- Student saved with face embedding

### 4. Mark Attendance
Click **"Mark Attendance"** to process classroom photos:
- Select class name and date
- Upload one or more classroom photos
- Click "Process Attendance"
- Review results and manually correct if needed
- Save attendance records

### 5. View Reports
Click **"Reports & Analytics"** to see:
- **Class-wise**: Attendance percentage for all students in a class
- **Date-wise**: All students present/absent on a specific date
- **Student-wise**: Individual student attendance history

## 📁 File Structure

```
Attendity/
├── index.html              # Landing page with navigation
├── face-test.html          # Face recognition testing interface
├── students.html           # Student registration & management
├── attendance.html         # Attendance marking from photos
├── reports.html            # Reports and analytics
├── styles.css              # Complete design system
└── js/
    ├── face-recognition.js # Core face recognition module
    └── db.js               # IndexedDB database manager
```

## 🔧 Technical Details

### Face Recognition
- **Library**: [face-api.js](https://github.com/justadudewhohacks/face-api.js) v0.22.2
- **Detection Model**: SSD MobileNetV1 (fast and accurate)
- **Recognition Model**: FaceNet (128D embeddings)
- **Matching Threshold**: 0.6 Euclidean distance
- **Processing**: Client-side (browser)

### Data Storage
- **Database**: IndexedDB (browser local storage)
- **Stores**: Students, Classes, Attendance
- **Face Descriptors**: 128-dimensional float arrays
- **Photos**: Base64-encoded JPEGs

### Browser Requirements
- Modern browser with JavaScript enabled
- IndexedDB support (all modern browsers)
- WebGL support (for GPU acceleration)
- Camera access (optional, for live capture)

## 🎯 How It Works

### 1. Student Registration
```
Photo Upload → Face Detection → Extract 128D Descriptor → Save to IndexedDB
```

The system:
- Detects the face in the uploaded photo
- Extracts facial landmarks (68 points)
- Generates a 128-dimensional "face descriptor" (embedding)
- Stores this descriptor along with student details

### 2. Attendance Marking
```
Classroom Photo → Detect All Faces → Extract Descriptors
  ↓
For Each Student in Class:
  Compare with All Detected Faces
  ↓
  Distance < 0.6? → PRESENT : ABSENT
```

The system:
- Detects all faces in the classroom photo
- Extracts descriptors for each detected face
- Compares each registered student against all detected faces
- Marks student as present if any face matches (distance < 0.6)

### 3. Face Matching Algorithm
Uses **Euclidean Distance** between 128D vectors:
- Lower distance = more similar faces
- Threshold: **0.6** (configurable)
- Typical match: 0.1 - 0.5
- Typical non-match: 0.7 - 1.2

## 📊 Testing with Sample Images

Two test images are included in the artifacts folder:

1. **Student Test Photo** - Use for registering a test student
2. **Classroom Group Photo** - Use for testing attendance marking

Or use your own photos for more accurate testing!

## 💡 Best Practices

### For Accurate Face Recognition:

✅ **Good Photos**:
- Clear, well-lit photos
- Face clearly visible (no obstruction)
- Frontal view preferred
- Avoid extreme angles

✅ **Student Registration**:
- One face per photo
- High resolution (minimum 200x200 pixels for face)
- Neutral expression works best
- Consistent lighting

✅ **Attendance Photos**:
- All students facing camera
- Good lighting conditions
- Faces not too small in frame
- Multiple photos increase accuracy

❌ **Avoid**:
- Blurry or low-resolution images
- Extreme angles or side profiles
- Heavy shadows or backlighting
- Faces covered by hands, books, etc.

## 🎨 Design Features

- **Dark Mode Theme** - Easy on the eyes
- **Glassmorphism** - Modern frosted glass effects
- **Gradient Accents** - Vibrant purple/pink gradients
- **Smooth Animations** - Polished user experience
- **Responsive Layout** - Works on all screen sizes
- **Interactive Cards** - Hover effects and transitions

## 🔒 Privacy & Security

All data is stored **locally** in your browser:
- ✅ No server uploads
- ✅ No cloud storage
- ✅ No tracking
- ✅ Complete privacy
- ✅ Offline functionality
- ✅ You control all data

Face descriptors are mathematical representations and cannot be reverse-engineered to reconstruct the original face.

## 🚧 Future Enhancements

- [ ] Export reports to CSV/PDF
- [ ] Teacher authentication system
- [ ] Multiple class management dashboard
- [ ] Video processing for attendance
- [ ] Progressive Web App (PWA) for mobile
- [ ] Cloud backup option
- [ ] Analytics charts (Chart.js integration)
- [ ] Email notifications
- [ ] Attendance alerts for low attendance

## 🐛 Troubleshooting

### Models Not Loading?
- Check internet connection (models loaded from CDN)
- Wait 10-15 seconds for first-time load
- Try refreshing the page

### Face Not Detected?
- Ensure photo has clear, visible face
- Check lighting in photo
- Try a different photo angle
- Face should be at least 100x100 pixels

### Low Matching Accuracy?
- Use clear, high-quality photos
- Ensure consistent lighting
- Register students with frontal photos
- Adjust threshold in `face-recognition.js` (FACE_CONFIG.MATCH_THRESHOLD)

### IndexedDB Errors?
- Clear browser cache and try again
- Check if browser allows IndexedDB
- Try incognito/private mode
- Check browser storage quota

## 📝 License

This project is created for educational purposes. Face-api.js is licensed under MIT.

## 🙏 Credits

- **face-api.js** by Vincent Mühler
- **Font**: Inter by Rasmus Andersson
- **Icons**: Unicode Emoji

## 📧 Support

For questions or issues:
1. Check the walkthrough.md for detailed documentation
2. Test with the face-test.html page first
3. Ensure photos meet quality guidelines

---

**Built with ❤️ for teachers who want to save time on attendance**

Open `index.html` to get started! 🚀
