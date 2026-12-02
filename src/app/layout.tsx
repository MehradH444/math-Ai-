import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'ریاضی‌یار هوشمند نهم | فصل ۴: توان و ریشه',
  description:
    'پلتفرم جامع و هوشمند آموزش فصل ۴ ریاضی نهم (توان و ریشه) مجهز به معلم خصوصی هوش مصنوعی، تخته هوشمند، شبیه‌ساز رادیکال و آزمون‌ساز',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* فونت فارسی وزیرمتن با اعداد فارسی و استایل رسمی KaTeX */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.css"
        />
      </head>
      <body className="font-sans antialiased selection:bg-indigo-500 selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
