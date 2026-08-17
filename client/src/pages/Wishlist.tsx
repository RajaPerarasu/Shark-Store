import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Wishlist() {
  const [, navigate] = useLocation();
  const { user, loading } = useAuth();
  const saved = trpc.wishlist.list.useQuery(undefined, { enabled: Boolean(user) });
  const remove = trpc.wishlist.toggle.useMutation({
    onSuccess: () => saved.refetch(),
    onError: (error) => toast(error.message),
  });
  useEffect(() => { if (!loading && !user) startLogin(); }, [loading, user]);
  if (loading) return <div className="min-h-screen bg-[#f8f6f2] p-10 font-serif text-2xl">Loading wishlist…</div>;
  if (!user) return <div className="p-10">Please sign in to continue.</div>;
  return <div className="min-h-screen bg-[#f8f6f2] text-[#1d2825]"><header className="border-b border-[#1d2825]/10"><div className="container flex h-20 items-center justify-between"><Link href="/" className="font-serif text-2xl">SHARK<span className="text-[#9b6b48]">.</span></Link><Link href="/" className="text-[10px] uppercase tracking-[0.2em] text-[#777]"><ArrowLeft className="mr-2 inline h-4 w-4" /> Back</Link></div></header><main className="container py-14"><p className="text-[10px] uppercase tracking-[0.25em] text-[#9b6b48]">Your saved edit</p><h1 className="mt-3 font-serif text-5xl tracking-[-0.05em]">Wishlist</h1>{saved.data?.length ? <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{saved.data.map((item) => <article key={item.id} className="group"><Link href={`/product/${item.product.slug}`}><div className="overflow-hidden bg-[#e9e1d6]"><img src={JSON.parse(item.product.images || "[]")[0] ?? ""} alt={item.product.name} className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div><h2 className="mt-4 font-serif text-xl">{item.product.name}</h2><p className="mt-1 text-sm text-[#777]">${Number(item.product.price).toFixed(2)}</p></Link><Button variant="ghost" className="mt-2 rounded-none px-0 text-[10px] uppercase tracking-[0.18em] text-[#9b6b48]" disabled={remove.isPending} onClick={() => remove.mutate({ productId: item.product.id })}><Trash2 className="mr-2 h-3 w-3" /> Remove</Button></article>)}</div> : <div className="mt-16 border-y border-[#1d2825]/10 py-16 text-center"><Heart className="mx-auto mb-5 h-8 w-8 text-[#9b6b48]" /><p className="font-serif text-2xl">Your saved pieces will appear here.</p><Button onClick={() => navigate("/")} className="mt-7 rounded-none bg-[#1d2825] uppercase tracking-[0.18em]">Explore the collection</Button></div>}</main></div>;
}
