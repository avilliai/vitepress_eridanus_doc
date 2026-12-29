import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { AsciiJellyfishBackdrop } from '@/components/AsciiJellyfishBackdrop';

export const metadata: Metadata = {
  title: {
    default: 'Eridanus',
    template: '%s | Eridanus',
  },
  description: '基于 OneBot v11 / Milky 协议的 QQ 机器人框架文档',
  icons: {
    icon: [
      { url: '/brand/eridanus-starwing.svg', type: 'image/svg+xml' },
      { url: '/logo.ico', sizes: 'any' },
    ],
    apple: '/brand/apple-touch-icon.png',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="relative flex min-h-screen flex-col antialiased">
        <RootProvider
          search={{
            options: {
              type: 'static',
            },
          }}
        >
          <AsciiJellyfishBackdrop />
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
          </div>
        </RootProvider>
      </body>
    </html>
  );
}
