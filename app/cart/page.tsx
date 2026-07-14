import PageShell from "@/components/PageShell";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
export default function CartPage(){return <PageShell><section className="mx-auto max-w-4xl px-5 py-20 text-center"><ShoppingCart className="mx-auto text-[#76B82A]" size={58}/><h1 className="mt-5 text-4xl font-bold">Your Cart</h1><p className="mt-4 text-lg text-gray-600">Your shopping cart is currently empty.</p><Link href="/shop" className="mt-8 inline-block rounded-xl bg-[#F4C542] px-7 py-4 font-bold text-[#003F2E]">Continue Shopping</Link></section></PageShell>}
