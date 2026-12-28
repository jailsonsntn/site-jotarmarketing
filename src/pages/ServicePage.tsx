import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { CheckCircle2, MessageCircle } from "lucide-react";
import PublicNavbar from "@/components/PublicNavbar";
import SiteFooter from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { SERVICE_PAGES } from "@/data/servicePages";
import { SITE_URL, setCanonical, setMetaByName, setMetaByProperty } from "@/lib/seo";
const CITIES=[["Praia Grande","/praiagrande"],["Santos","/santos"],["São Vicente","/saovicente"],["Cubatão","/cubatao"],["Guarujá","/guaruja"],["Bertioga","/bertioga"],["Mongaguá","/mongagua"],["Itanhaém","/itanhaem"],["Peruíbe","/peruibe"]];
export default function ServicePage({serviceKey}:{serviceKey:keyof typeof SERVICE_PAGES}){
 const c=SERVICE_PAGES[serviceKey];
 useEffect(()=>{ if(!c)return; const url=`${SITE_URL}/${c.slug}`; document.title=c.title; setMetaByName("description",c.description); setMetaByProperty("og:title",c.title); setMetaByProperty("og:description",c.description); setMetaByProperty("og:url",url); setMetaByName("twitter:title",c.title); setMetaByName("twitter:description",c.description); setCanonical(url);
 const s=document.createElement("script"); s.id="service-seo-jsonld"; s.type="application/ld+json"; s.textContent=JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"Service",name:c.name,provider:{"@type":"ProfessionalService",name:"Jota R Marketing | Sites e SEO",url:SITE_URL,telephone:"+5513985994965",openingHours:"Mo-Su 00:00-24:00"},areaServed:CITIES.map(([name])=>({"@type":"City",name})),url,description:c.description},{"@type":"FAQPage",mainEntity:c.faq.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))}]}); document.head.appendChild(s); return ()=>{s.remove();}; },[c]);
 if(!c)return <Navigate to="/" replace/>;
 return <div className="min-h-screen text-[#1e2124]"><PublicNavbar transparent/><main className="px-5 pb-16 pt-28 lg:px-8 lg:pt-44"><article className="mx-auto max-w-5xl rounded-[2rem] border border-[#1e2124]/10 bg-white/80 p-8 backdrop-blur lg:p-12">
 <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#194f45]">JR Marketing · Jota R Marketing | Sites e SEO</p>
 <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{c.heading}</h1><p className="mt-5 text-lg leading-relaxed text-[#2f353b]/85">{c.intro}</p>
 <h2 className="mt-10 font-display text-3xl">O que está incluído</h2><ul className="mt-4 space-y-3">{c.includes.map(i=><li key={i} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#194f45]"/><span>{i}</span></li>)}</ul>
 <h2 className="mt-10 font-display text-3xl">Cidades atendidas</h2><p className="mt-4 leading-relaxed">{CITIES.map(([n,p],i)=><span key={p}>{i>0?" · ":""}<Link className="font-semibold text-[#194f45] hover:underline" to={p}>Criação de Sites em {n}</Link></span>)}</p>
 <h2 className="mt-10 font-display text-3xl">Perguntas frequentes</h2>{c.faq.map(f=><section key={f.question} className="mt-5"><h3 className="font-display text-xl">{f.question}</h3><p className="mt-2 leading-relaxed text-[#2f353b]/85">{f.answer}</p></section>)}
 <div className="mt-10 flex flex-wrap gap-3"><Button asChild className="rounded-full"><a href="https://wa.me/5513985994965" target="_blank" rel="noreferrer"><MessageCircle className="mr-2 h-4 w-4"/>Pedir análise no WhatsApp</a></Button><Button asChild variant="outline" className="rounded-full"><a href="https://wa.me/5513985994965" target="_blank" rel="noreferrer">Solicitar orçamento no WhatsApp</a></Button></div>
 <p className="mt-6 text-sm text-[#2f353b]/75">Atendimento online 24 horas · Praia Grande e Baixada Santista · (13) 98599-4965</p>
 </article></main><SiteFooter/></div>;
}
