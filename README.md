# 💝 Chocolate Day Apology Website

A beautiful, romantic single-page React application created to apologize for not giving real chocolate on Chocolate Day, featuring smooth animations, interactive elements, and background music.

## ✨ Features

- **Romantic Design**: Soft gradient background with pink/pastel/chocolate theme
- **Smooth Animations**: Fade-in effects, heartbeat animations, and hover interactions
- **Interactive Gift Reveal**: Click a button to reveal the surprise content
- **Background Music**: Romantic music with smooth fade-in and play/pause controls
- **Mobile Responsive**: Optimized for all screen sizes
- **Clean Code**: Well-organized component structure with detailed comments

## 🎯 Sections

1. **Hero Section** - Title with animated heart emoji
2. **Apology Section** - Heartfelt apology message
3. **Virtual Chocolates** - 6 interactive chocolate cards with hover effects
4. **Message Section** - Final sincere message
5. **Footer** - Personal signature

## 📁 Project Structure

```
chocolate-day-apology/
├── public/
│   └── music/
│       ├── README.md
│       └── romantic-music.mp3 (you need to add this)
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Apology.jsx
│   │   ├── Chocolates.jsx
│   │   ├── Message.jsx
│   │   ├── MusicPlayer.jsx
│   │   ├── GiftButton.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── Hero.css
│   │   ├── Apology.css
│   │   ├── Chocolates.css
│   │   ├── Message.css
│   │   ├── MusicPlayer.css
│   │   ├── GiftButton.css
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation & Running Locally

1. **Navigate to the project directory**:

   ```bash
   cd chocolate-day-apology
   ```

2. **Install dependencies** (if not already installed):

   ```bash
   npm install
   ```

3. **Add your music file**:
   - Place a romantic MP3 file in `public/music/`
   - Name it exactly: `romantic-music.mp3`
   - See `public/music/README.md` for recommendations

4. **Start the development server**:

   ```bash
   npm run dev
   ```

5. **Open in browser**:
   - The app will open at `http://localhost:5173`
   - Or click the link shown in your terminal

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be in the `dist/` folder.

## 🌐 Deploying to Netlify

### Method 1: Drag & Drop (Easiest)

1. **Build the project**:

   ```bash
   npm run build
   ```

2. **Go to Netlify**:
   - Visit [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder
   - Your site will be live instantly!

### Method 2: Git Integration (Recommended)

1. **Push your code to GitHub**:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Configure build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

3. **Your site is live!**
   - Netlify will give you a URL like `https://random-name.netlify.app`
   - You can customize the domain in site settings

### Method 3: Netlify CLI

1. **Install Netlify CLI**:

   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:

   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

## 🎵 Music Setup

**IMPORTANT**: You must add your own music file for the music player to work.

1. Find a romantic instrumental track (see `public/music/README.md` for suggestions)
2. Convert it to MP3 format if needed
3. Rename it to `romantic-music.mp3`
4. Place it in `public/music/` folder

## 🎨 Customization

### Change the Name in Footer

Edit `src/components/Footer.jsx`:

```jsx
Made with 💖 by [Your Name]
```

### Modify Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-pink: #ffb6c1;
  --secondary-pink: #ffd1dc;
  --chocolate-brown: #8b4513;
}
```

### Adjust Text Content

Each component has its own file in `src/components/` - simply edit the text in the JSX.

## 🛠️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations
- **Google Fonts** - Poppins font family

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💡 Tips

- Test the music on different browsers before sharing
- Make sure the music file is not too large (< 5MB recommended)
- Preview on mobile before deploying
- Share the link with confidence!

## 📄 License

This project is free to use and modify for personal purposes.

## ❤️ Made With Love

Created with care for someone special. Feel free to customize and make it your own!

---

**Need help?** Check the comments in the code - every component is well-documented!
