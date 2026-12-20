import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export function CookieConsent() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const policy = pathname === "/privacy";
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  const refresh = () => { setAnalytics(readChoice("analytics") === "granted"); setAdvertising(readChoice("advertising") === "granted"); };
  useEffect(() => {
    let active = true;
    const check = () => { void needsAnswer(["analytics", "advertising"]).then((needed) => { if (active) setOpen(needed); }); };
    check();
    const unsubscribe = onConsentChange(check);
    const show = () => { refresh(); setSettings(true); setOpen(true); };
    window.addEventListener("open-cookie-settings", show);
    return () => { active = false; unsubscribe(); window.removeEventListener("open-cookie-settings", show); };
  }, []);
  useEffect(() => {
    if (!open) return;
    if (!policy) {
      const root = document.getElementById("root");
      root?.setAttribute("inert", "");
      return () => root?.removeAttribute("inert");
    }
    const root = document.getElementById("root");
    const resize = () => { if (root) root.style.paddingBottom = `${panel.current?.offsetHeight ?? 0}px`; };
    const observer = new ResizeObserver(resize);
    if (panel.current) observer.observe(panel.current);
    resize();
    return () => { observer.disconnect(); if (root) root.style.paddingBottom = ""; };
  }, [open, policy, settings]);
  const save = (a: boolean, b: boolean) => {
    saveChoices({ analytics: a ? "granted" : "denied", advertising: b ? "granted" : "denied" });
    setOpen(false); setSettings(false);
  };
  const body = <>
    {settings ? <div className="space-y-5">
      <p className="font-body text-sm text-muted-foreground">Necessary: always on. Essential cookies keep the site working.</p>
      {gpc && <p className="text-sm">Your browser’s privacy signal applies. Optional tracking is off.</p>}
      <div className="flex items-center justify-between gap-4"><label htmlFor="cookie-analytics" className="text-sm">Analytics, provided by Lovable and Google</label><Switch id="cookie-analytics" checked={!gpc && analytics} disabled={gpc} onCheckedChange={setAnalytics} /></div>
      <div className="flex items-center justify-between gap-4"><label htmlFor="cookie-advertising" className="text-sm">Advertising, provided by Google and Meta</label><Switch id="cookie-advertising" checked={!gpc && advertising} disabled={gpc} onCheckedChange={setAdvertising} /></div>
      <Button variant="outline" onClick={() => save(analytics, advertising)}>Save choices</Button>
    </div> : <>
      <div className="grid grid-cols-2 gap-3"><Button variant="outline" onClick={() => save(false, false)}>Reject all</Button><Button variant="outline" onClick={() => save(true, true)}>Accept all</Button></div>
      <Button variant="link" className="px-0" onClick={() => { refresh(); setSettings(true); }}>Cookie settings</Button>
    </>}
    <Link to="/privacy" className="block text-sm underline">Privacy Policy</Link>
  </>;
  const text = "We count visits without identifying you. With your permission, we measure clicks and use analytics and advertising cookies to understand visits and enquiries and personalise advertising. This helps us improve the site and measure our advertising.";
  if (!open) return null;
  if (policy) return <div ref={panel} role="region" aria-label="Cookie choices" className="fixed bottom-0 inset-x-0 z-[100] border-t border-border bg-background p-5 max-h-[70svh] overflow-y-auto"><div className="max-w-3xl mx-auto space-y-4"><h2 className="font-display text-2xl">{settings ? "Cookie settings" : "Your privacy choices"}</h2><p className="text-sm text-muted-foreground">{text}</p>{body}</div></div>;
  return <Dialog open={open} modal><DialogPortal><DialogOverlay className="z-[100]" /><DialogPrimitive.Content onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()} onInteractOutside={(e) => e.preventDefault()} className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 border border-border bg-background p-6 md:p-8 space-y-5 max-h-[90svh] overflow-y-auto shadow-xl"><DialogTitle className="font-display text-3xl">{settings ? "Cookie settings" : "Your privacy choices"}</DialogTitle><DialogDescription className="font-body text-sm leading-relaxed">{text}</DialogDescription>{body}</DialogPrimitive.Content></DialogPortal></Dialog>;
}
