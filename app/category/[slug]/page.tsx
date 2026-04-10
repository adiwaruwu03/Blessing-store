import { CategoryPageContent } from '@/components/category-page-content';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { getProductsByGender } from '@/lib/products';
import { notFound } from 'next/navigation';
import { Gender } from '@/lib/types';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  if (slug !== 'pria' && slug !== 'wanita') {
    notFound();
  }

  const gender: Gender = slug;
  const products = await getProductsByGender(gender);

  return (
    <>
      <Navbar />
      <CategoryPageContent gender={gender} products={products} />
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
