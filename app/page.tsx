import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import Carousel from '@/components/Carousel';
import Products from '@/components/Products';
import { Benefits, Emprende, FAQ, FinalCTA } from '@/components/Sections';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
export default function Page() {
  return (<><Header /><main><Hero /><Intro /><Carousel /><Products /><Benefits /><Emprende /><FAQ /><FinalCTA /></main><Footer /><WhatsAppFloat /></>);
}
