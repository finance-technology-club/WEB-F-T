import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { generateSEOMetadata, generateWebsiteSchema } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'], 
  variable: '--font-mono' 
});

export const metadata: Metadata = generateSEOMetadata({
  title: 'Finance & Technology Club | Quant Trading, HFT, AI/ML in Finance',
  description: 'Join India\'s premier student community for quantitative finance, high-frequency trading, algorithmic trading, AI/ML in finance, blockchain, and financial engineering. Learn from industry experts and work on real-world fintech projects.',
  keywords: [
    'quant finance club',
    'finance and technology club',
    'quantitative club',
    'HFT club India',
    'AI in finance',
    'fintech student community',
    'quant trading community',
    'algo trading club',
    'financial engineering',
    'quantitative research',
  ],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = generateWebsiteSchema();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-fintech-dark text-foreground`}>
        <div className="relative min-h-screen flex flex-col">
          {/* Animated background */}
          <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none" />
          <div className="fixed inset-0 bg-gradient-to-b from-fintech-darker via-fintech-dark to-fintech-darker pointer-events-none" />
          
          {/* Main content */}
          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
