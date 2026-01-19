import './globals.css';
import { ProductProvider } from '@/context/ProductsContext';
import Navbar from '@/components/NavBar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProductProvider>
          <Navbar />
          {children}
        </ProductProvider>
      </body>
    </html>
  );
}
