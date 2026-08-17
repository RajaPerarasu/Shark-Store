import { Link, useLocation } from "wouter";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";

export default function OrderConfirmation() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] ?? "");
  const orderNumber = params.get("orderNumber") ?? params.get("order");
  const sessionId = params.get("session_id");
  const confirmation = trpc.checkout.verifySession.useQuery(
    { sessionId: sessionId ?? "", orderNumber: orderNumber ?? "" },
    { enabled: Boolean(sessionId && orderNumber) },
  );

  if (!sessionId || !orderNumber) {
    return <div className="flex min-h-screen items-center justify-center bg-[#f8f6f2] px-6 text-center text-[#1d2825]"><div><p className="font-serif text-3xl">Payment confirmation unavailable</p><p className="mt-3 text-sm text-[#777]">Return to checkout to complete your order.</p><Link href="/checkout"><Button className="mt-6 rounded-none bg-[#1d2825]">Return to checkout</Button></Link></div></div>;
  }
  if (confirmation.isLoading) {
    return <div className="flex min-h-screen items-center justify-center bg-[#f8f6f2] text-[#1d2825]"><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Verifying your payment…</div>;
  }
  if (confirmation.isError || !confirmation.data?.verified) {
    return <div className="flex min-h-screen items-center justify-center bg-[#f8f6f2] px-6 text-center text-[#1d2825]"><div><p className="font-serif text-3xl">We are still confirming your payment</p><p className="mt-3 text-sm text-[#777]">Your order has not been marked as paid yet. Please check your email or return to your orders shortly.</p><Link href="/orders"><Button className="mt-6 rounded-none bg-[#1d2825]">View my orders</Button></Link></div></div>;
  }
  return <div className="flex min-h-screen items-center justify-center bg-[#f8f6f2] px-6 text-center text-[#1d2825]"><div className="max-w-lg"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e9e1d6] text-[#9b6b48]"><Check className="h-8 w-8" /></div><p className="mt-8 text-[10px] uppercase tracking-[0.28em] text-[#9b6b48]">Payment confirmed</p><h1 className="mt-4 font-serif text-5xl tracking-[-0.05em]">You chose well.</h1><p className="mt-5 text-sm leading-7 text-[#777]">Your order <strong className="text-[#1d2825]">{confirmation.data.orderNumber}</strong> is confirmed. We have sent the receipt and order details to your email.</p><Link href="/"><Button className="mt-9 h-12 rounded-none bg-[#1d2825] px-7 text-[10px] uppercase tracking-[0.2em] hover:bg-[#9b6b48]">Continue shopping <ArrowRight className="ml-2 h-4 w-4" /></Button></Link></div></div>;
}
