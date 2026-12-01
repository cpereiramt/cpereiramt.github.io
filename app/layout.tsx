import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://claytonpereira.com'),
  title: 'Clayton Pereira | Software Engineer',
  description: 'Software engineer focused on Java, Spring Boot, distributed systems, cloud and full-stack product development.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Clayton Pereira | Software Engineer', description: 'Professional experience, software engineering and selected projects.', type: 'website', url: '/' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}"}}/></head><body>{children}</body></html>;
}
