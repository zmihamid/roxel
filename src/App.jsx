import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhyUsAndClients from './components/WhyUsAndClients';
import CatalogAndServices, {
  ProductCategories,
  ProductShowcase,
} from './components/CatalogAndServices';
import {
  Footer,
  QuoteModal,
  ArticleModal,
  ProductDetailModal,
} from './components/FooterAndModals';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [quoteSubject, setQuoteSubject] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);

  return (
    <div className="min-h-screen bg-white text-[#4A4A4A]">
      <Header onOpenQuote={setQuoteSubject} />

      <main>
        <HeroSection onOpenQuote={setQuoteSubject} />

        <ProductCategories onSelectCategory={setActiveCategory} />

        <ProductShowcase
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenQuote={setQuoteSubject}
          onOpenProduct={setActiveProduct}
        />

        <WhyUsAndClients onOpenQuote={setQuoteSubject} />

        <CatalogAndServices
          onOpenQuote={setQuoteSubject}
          onOpenArticle={setActiveArticle}
        />
      </main>

      <Footer
        onOpenQuote={setQuoteSubject}
        onSelectCategory={setActiveCategory}
      />

      {/* Interactive Single-Page Modals */}
      <QuoteModal
        subject={quoteSubject}
        onClose={() => setQuoteSubject(null)}
      />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenQuote={setQuoteSubject}
      />
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onOpenQuote={setQuoteSubject}
      />
    </div>
  );
}
