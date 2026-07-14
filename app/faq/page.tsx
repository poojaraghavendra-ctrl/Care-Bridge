import PageShell from "@/components/PageShell";
const faqs=[
 ["How can I place an order?","Order through the Shop page, call our team or send your list on WhatsApp."],
 ["Can I send products to my parents?","Yes. Enter your loved one's address during checkout."],
 ["Can I create a personalised care box?","Yes. Use the Care Box page to select kits and add a personal message."],
 ["Are online payments active?","This starter includes the checkout design. Connect your chosen payment gateway before launch."],
];
export default function FAQPage(){return <PageShell><section className="mx-auto max-w-4xl px-5 py-16"><h1 className="text-center text-4xl font-bold">Frequently Asked Questions</h1><div className="mt-10 space-y-5">{faqs.map(([q,a])=><article key={q} className="rounded-2xl border border-[#E6D9A6] bg-white p-6"><h2 className="text-xl font-bold">{q}</h2><p className="mt-2 leading-7 text-gray-600">{a}</p></article>)}</div></section></PageShell>}
