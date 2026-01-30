# Bhawesh Kumar Singh - Portfolio

A modern, full-stack portfolio website featuring a dark theme with stunning animations and a functional contact form.

## 🚀 Live Demo

**Portfolio URL:** https://tech-folio-77.preview.emergentagent.com

## ✨ Features

- **Dark Theme Design** with blue-cyan gradient accents
- **Modern Animations**: Cursor glow, button ripple effects, hover glows, floating particles
- **Fully Responsive** design for all devices
- **Working Contact Form** with MongoDB backend integration
- **8 Main Sections**: Hero, About, Skills, Projects, Experience, Certifications, Contact, Footer
- **Fast & Optimized** with React and FastAPI

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Tailwind CSS** - Styling
- **Shadcn/ui** - Component library
- **Axios** - API requests
- **Lucide React** - Icons

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - Database
- **Pydantic** - Data validation
- **Motor** - Async MongoDB driver

## 📦 Installation

### Prerequisites
- Node.js 16+ and Yarn
- Python 3.8+
- MongoDB (local or MongoDB Atlas)

### Frontend Setup

```bash
cd frontend
yarn install
yarn start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

The backend will run on `http://localhost:8001`

### Environment Variables

**Frontend** (`frontend/.env`):
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Backend** (`backend/.env`):
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio
```

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── styles/          # CSS files
│   │   ├── mockData.js      # Portfolio data
│   │   └── App.js           # Main app
│   └── package.json
│
├── backend/
│   ├── models/              # Pydantic models
│   ├── routes/              # API routes
│   ├── server.py            # Main server
│   └── requirements.txt
│
└── README.md
```

## 🎨 Customization

### Update Your Information

Edit `/frontend/src/mockData.js` to update:
- Personal information (name, email, phone)
- About section content
- Skills and technologies
- Projects and experience
- Certifications
- Social media links

### Change Colors

Edit `/frontend/src/index.css` to modify the color scheme:
```css
:root {
  --background: 0 0% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  /* ... more color variables */
}
```

## 📧 Contact Form

The contact form:
- ✅ Validates email format and required fields
- ✅ Stores submissions in MongoDB
- ✅ Displays success/error messages
- ✅ Prevents spam with IP tracking
- 🔜 Email notifications (add SendGrid API key)

### API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/contacts` - Get all submissions (admin)
- `PATCH /api/contacts/:id` - Update submission status
- `GET /api/contacts/:id` - Get single submission

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set environment variable: `REACT_APP_BACKEND_URL`
4. Deploy!

### Backend Deployment (Railway/Render)

1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables: `MONGO_URL`, `DB_NAME`
4. Deploy!

### Database (MongoDB Atlas)

1. Create free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Get connection string
3. Update `MONGO_URL` in backend `.env`

## 📄 License

MIT License - Feel free to use this for your own portfolio!

## 👤 Author

**Bhawesh Kumar Singh**
- Email: bhawesh0100@gmail.com
- Location: Bengaluru, India
- GitHub: [@bhawesh0100](https://github.com/bhawesh0100)

## 🙏 Acknowledgments

- Built with React and FastAPI
- UI components from Shadcn/ui
- Icons from Lucide React
- Deployed on Emergent Agent

---

Made with ❤️ by Bhawesh Kumar Singh
