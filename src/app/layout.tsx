import './global.css';
import Navbar from './component/Navbar'
import Footer from './component/Footer';

export const metadata = {
  title: "My Next.js App",
  description: "Learning Next.js with Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        <main className="min-h-screen container mx-auto p-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
