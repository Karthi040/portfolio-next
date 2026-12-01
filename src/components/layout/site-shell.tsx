
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { CustomCursor } from "@/components/animations/custom-cursor";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <CustomCursor />
      <SiteHeader />
      {children}
      <SiteFooter />
    </SmoothScroll>
  );
}
