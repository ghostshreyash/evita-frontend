import { cn } from "cn"

import { brand } from "@/config/brand"

/*
 * The two marks that sit beside Olivine's own on the sign-in screen: the
 * licensee who coordinates the Pan India digital hub, and the firm retained
 * behind it. Artwork is in public/brand/; replace with the originals when the
 * vector files arrive.
 */

/** Syamantaka Technologies wordmark - the licensee named in the footer. */
export function SyamantakaLogo({ className }: { className?: string }) {
  return (
    <img
      src="/brand/syamantaka-logo.png"
      alt={brand.licensee.name}
      className={cn("w-auto object-contain", className)}
    />
  )
}

/** Legal Eagles seal, carried top right. */
export function LegalEaglesSeal({ className }: { className?: string }) {
  return (
    <img
      src="/brand/legal-eagles-seal.png"
      alt={brand.counsel.name}
      className={cn("aspect-square shrink-0 object-contain", className)}
    />
  )
}
