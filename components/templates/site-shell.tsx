import type { ReactNode } from "react";
import { SiteFooter } from "@/components/organisms/site-footer";
import { SiteHeader } from "@/components/organisms/site-header";

/** KENTY CREATIVE自身のページ用の外枠。架空ブランドのデモページには使わない。 */
export function SiteShell({ className, children }: { className?: string; children: ReactNode }) {
  return <div className="site">
    <a className="skip-link" href="#main-content">本文へ移動</a>
    <SiteHeader />
    <main id="main-content" tabIndex={-1} className={className}>{children}</main>
    <SiteFooter />
  </div>;
}
