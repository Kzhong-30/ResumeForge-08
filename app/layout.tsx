import type { Metadata } from 'next';
import { ToastProvider } from '@/contexts/ToastContext';
import './globals.css';

export const metadata: Metadata = {
  title: '简历制作工具 - 专业简历生成器',
  description: '使用 Next.js 14 构建的专业简历制作工具，支持多种模板，实时预览，一键导出 PDF 和 JSON',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='zh-CN'
      className='h-full antialiased'
    >
      <body className='min-h-full'>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
