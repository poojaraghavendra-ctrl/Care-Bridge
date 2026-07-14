import PageShell from "@/components/PageShell";
import { Bath, BedDouble, HeartPulse, Home, PackageCheck, PersonStanding, ShoppingBasket } from "lucide-react";
const products=[
 ["Digital Blood Pressure Monitor","Health & Wellness",1999,HeartPulse],
 ["Walking Stick with Support Grip","Mobility Support",899,PersonStanding],
 ["Senior Personal Care Kit","Personal Care",1299,Bath],
 ["Home Safety Essentials Pack","Home Safety",1499,Home],
 ["Comfort Pillow Set","Comfort & Sleep",1199,BedDouble],
 ["Monthly Senior Care Pack","Care Box",2499,PackageCheck],
];
export default function ShopPage(){return <PageShell><section className="bg-gradient-to-br from-[#002E22] via-[#003F2E] to-[#0A5A42] px-5 py-16 text-center text-white"><ShoppingBasket className="mx-auto text-[#F4C542]" size={48}/><h1 className="mt-5 text-4xl font-bold md:text-5xl">Shop Senior Essentials</h1><p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">Dependable health, comfort, mobility and everyday care products.</p></section><section className="py-16"><div className="mx-auto max-w-7xl px-5 md:px-8"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map(([name,cat,price,I])=>{const Icon=I as React.ElementType;return <article key={name as string} className="overflow-hidden rounded-3xl border border-[#E6D9A6] bg-white shadow-sm"><div className="flex h-52 items-center justify-center bg-[#EAF5DE]"><Icon size={54} className="text-[#76B82A]"/></div><div className="p-6"><p className="text-sm font-bold uppercase tracking-wide text-[#C9981D]">{cat as string}</p><h2 className="mt-2 text-xl font-bold">{name as string}</h2><div className="mt-6 flex items-center justify-between"><p className="text-2xl font-bold text-[#003F2E]">₹{Number(price).toLocaleString("en-IN")}</p><button className="rounded-xl bg-[#F4C542] px-5 py-3 font-bold text-[#003F2E]">Add to Cart</button></div></div></article>})}</div></div></section></PageShell>}
