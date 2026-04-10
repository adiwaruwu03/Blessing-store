import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';
import { ProductNotFoundContent } from '@/components/product-not-found-content';
import { ProductPageContent } from '@/components/product-page-content';
import { FloatingWhatsAppButton } from '@/components/whatsapp-button';
import { getProductById, getRelatedProducts } from '@/lib/products';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return (
      <>
        <Navbar />
        <ProductNotFoundContent />
        <Footer />
        <FloatingWhatsAppButton />
      </>
    );
  }

  const relatedProducts = await getRelatedProducts(product, 4);

  return (
    <>
      <Navbar />
      <ProductPageContent product={product} relatedProducts={relatedProducts} />
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
