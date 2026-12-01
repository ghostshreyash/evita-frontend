import { brand } from "@/config/brand"
import { LegalEaglesSeal, SyamantakaLogo } from "@/components/common/partner-marks"

/**
 * The licence the deployment runs under, carried on every screen behind the
 * sign-in exactly as it is on the sign-in screen itself.
 *
 * It is not sticky. Height is the scarce dimension on a tablet held in two
 * hands, so this sits at the end of the page rather than holding a strip of
 * the screen permanently - on a short page the shell's flex column still
 * pushes it to the bottom.
 *
 * The right-hand padding clears the help assistant, which is docked in that
 * corner on every screen and would otherwise sit on top of the notice.
 *
 * Both marks keep the cream backing they have on the sign-in screen: it is
 * what they were drawn on, and it holds them legible wherever the surface
 * behind them goes.
 */
export function AppFooter() {
  return (
    <footer className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t bg-card py-2.5 ps-3 pe-20 sm:ps-4 sm:pe-24">
      {/*
        * Both marks together on the left, Olivine's own notice alone on the
        * right: beside the copyright the seal reads as Olivine's, and inside
        * the licensee's chip it reads as the licensee's. It is neither.
        */}
      <span className="flex items-center gap-2">
        <LegalEaglesSeal className="size-11 rounded-full bg-[#f7f4ee] p-0.5" />
        <span className="flex items-center gap-2.5 rounded-lg bg-[#f7f4ee] px-2.5 py-1.5">
          <SyamantakaLogo className="h-5" />
          <span aria-hidden className="h-6 w-px bg-brand-navy/15" />
          <span className="flex flex-col leading-tight">
            <span className="text-[0.7rem] font-semibold text-brand-navy">{brand.licensee.name}</span>
            <span className="text-[0.65rem] text-brand-navy/70">{brand.licensee.role}</span>
          </span>
        </span>
      </span>

      <span className="text-xs font-semibold text-foreground">
        © {new Date().getFullYear()} Olivine Global Systems. All rights reserved.
      </span>
    </footer>
  )
}
