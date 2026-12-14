import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '64kb' }));

interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const submissions: ContactSubmission[] = [];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.post('/api/contact', (req: Request, res: Response) => {
  const body = req.body as Record<string, unknown>;
  const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    res.status(400).json({ error: 'Please enter your full name (2–120 characters).' });
    return;
  }

  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }

  if (subject.length < 2 || subject.length > 160) {
    res.status(400).json({ error: 'Please provide a clear subject line.' });
    return;
  }

  if (message.length < 10 || message.length > 4000) {
    res.status(400).json({ error: 'Please share at least a brief message (10+ characters).' });
    return;
  }

  const record: ContactSubmission = {
    id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    fullName,
    email,
    subject,
    message,
    submittedAt: new Date().toISOString(),
  };

  submissions.unshift(record);
  if (submissions.length > 100) {
    submissions.length = 100;
  }

  res.status(201).json({
    ok: true,
    id: record.id,
    submittedAt: record.submittedAt,
    message: 'Thank you for your inquiry. Your message has been received.',
  });
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
