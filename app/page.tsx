import { Footer } from '@/components/footer';
import { HomePageContent } from '@/components/home-page-content';
import { Navbar } from '@/components/navbar';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { getFeaturedProducts } from '@/lib/products';

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <>
      <Navbar />
      <HomePageContent featuredProducts={featuredProducts} />
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
