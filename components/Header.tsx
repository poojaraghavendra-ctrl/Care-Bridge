"use client";
import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"], ["Shop", "/shop"], ["Care Box", "/care-box"],
  ["About", "/about"], ["Help", "/help"], ["FAQ", "/faq"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-[#F4C542]/30 bg-[#003F2E] shadow-md">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
      <Link href="/"><Image src="/carebridge-logo.png" alt="CareBridge" width={190} height={95} priority className="h-16 w-auto rounded-lg object-contain" /></Link>
      <nav className="hidden gap-6 text-base font-semibold text-white lg:flex">{links.map(([n,h])=><Link key={h} href={h} className="hover:text-[#F4C542]">{n}</Link>)}</nav>
      <div className="hidden items-center gap-3 md:flex">
        <a href="tel:+919999999999" className="flex items-center gap-2 rounded-xl border-2 border-[#F4C542] px-4 py-3 font-bold text-[#F4C542] hover:bg-[#F4C542] hover:text-[#003F2E]"><Phone size={19}/>Call Us</a>
        <Link href="/cart" className="rounded-xl bg-[#F4C542] p-3 text-[#003F2E]"><ShoppingCart size={23}/></Link>
      </div>
      <button onClick={()=>setOpen(!open)} className="text-[#F4C542] lg:hidden" aria-label="Menu">{open?<X size={30}/>:<Menu size={30}/>}</button>
    </div>
    {open && <nav className="border-t border-white/10 bg-[#002E22] px-5 py-5 lg:hidden"><div className="flex flex-col gap-4 text-lg font-semibold text-white">{links.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{n}</Link>)}</div></nav>}
  </header>;
}
