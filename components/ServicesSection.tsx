import Link from "next/link";
import { CalendarClock, HeartPulse, Home, MessageCircle, PackageCheck, ShoppingBasket } from "lucide-react";
const services=[
 {title:"Senior Essentials",description:"Health, hygiene, mobility, nutrition and daily comfort products.",icon:ShoppingBasket,href:"/shop"},
 {title:"Personalised Care Boxes",description:"Create a thoughtful package for parents or loved ones.",icon:PackageCheck,href:"/care-box"},
 {title:"Monthly Deliveries",description:"Arrange repeat deliveries for frequently needed essentials.",icon:CalendarClock,href:"/shop"},
 {title:"Health and Wellness",description:"Products that support everyday senior wellness.",icon:HeartPulse,href:"/shop"},
 {title:"Home Support",description:"Products for safer, more comfortable independent living.",icon:Home,href:"/shop"},
 {title:"Assisted Ordering",description:"Place an order through phone or WhatsApp support.",icon:MessageCircle,href:"/help"}
];
export default function ServicesSection(){return <section className="py-20"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="text-center"><p className="font-bold uppercase tracking-[.2em] text-[#C9981D]">CareBridge services</p><h2 className="mt-3 text-3xl font-bold md:text-4xl">Everything needed for everyday care</h2></div><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(s=>{const Icon=s.icon;return <Link key={s.title} href={s.href} className="rounded-3xl border border-[#E6D9A6] bg-white p-7 shadow-sm hover:-translate-y-1 hover:border-[#F4C542] hover:shadow-xl"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5DE] text-[#76B82A]"><Icon size={30}/></div><h3 className="mt-5 text-2xl font-bold">{s.title}</h3><p className="mt-3 leading-7 text-gray-600">{s.description}</p><p className="mt-5 font-bold text-[#C9981D]">Learn more →</p></Link>})}</div></div></section>}
