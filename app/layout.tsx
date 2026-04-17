import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Abi Tour | Travel Haji dan Umroh',
  description: 'Wujudkan Niat Suci Anda Bersama Abi Tour',
  icons: {
    icon: 'https://myimgs.org/storage/images/20244/vk9b6zc9pnrg80cxayp8wrwjs4_result_0.png',
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
