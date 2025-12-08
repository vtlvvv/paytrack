# PayTrack

A modern invoice management and payment tracking platform with passwordless authentication.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✨ Features

- 🔐 **Passwordless Authentication** - Magic link login via Supabase
- 📊 **Dashboard** - Real-time invoice and payment tracking
- 💰 **Invoice Management** - Create, track, and manage invoices
- 💳 **Payment Tracking** - Record and monitor payments
- 🔔 **Reminders** - Automated payment reminder system
- 👤 **User Profile** - Business information management
- 📱 **Responsive Design** - Works on all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (Magic Link)
- **Deployment**: Vercel

## 📁 Project Structure

```
PayTrack/
├── app/              # Next.js pages and API routes
├── components/       # React components
├── lib/              # Utility functions and configs
├── supabase/         # Database migrations
├── docs/             # Documentation
└── public/           # Static assets
```

## 📚 Documentation

- [Project Overview](docs/project-overview.md) - Complete project documentation
- [Authentication Guide](docs/auth-magic-link.md) - Magic link setup and usage
- [Database Setup](docs/database-setup.sql) - Complete database schema

## 🔧 Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 🗄️ Database Setup

1. Create a Supabase project
2. Run the SQL from `docs/database-setup.sql` in the SQL Editor
3. Configure authentication redirect URL: `http://localhost:3000/auth/callback`

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch
```

## 📦 Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 🚀 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/paytrack)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Don't forget to add production redirect URL in Supabase:
`https://yourdomain.com/auth/callback`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel](https://vercel.com/)

---

**Built with ❤️ using Next.js, TypeScript, and Supabase**
