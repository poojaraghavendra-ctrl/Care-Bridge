import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Headphones, PackageCheck, ShieldCheck } from "lucide-react";
export default function HomePage(){return <main className="min-h-screen bg-[#FAF8EF] text-[#173B30]"><Header/><HeroSection/><ServicesSection/><section className="bg-[#003F2E] py-16 text-white"><div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">{[[ShieldCheck,"Trusted Products"],[PackageCheck,"Careful Packaging"],[Headphones,"Human Support"]].map(([I,t])=>{const Icon=I as React.ElementType; return <div key={t as string} className="rounded-2xl bg-white/10 p-6 text-center"><Icon className="mx-auto text-[#F4C542]" size={36}/><h3 className="mt-4 text-xl font-bold">{t as string}</h3></div>})}</div></section><Footer/><WhatsAppButton/></main>}
