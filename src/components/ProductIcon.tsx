import Image from "next/image";
import { Layers, Tv } from "lucide-react";
import { assetUrl } from "@/lib/site";

export function ProductIcon({
  name,
  iconPath,
  primaryCategory,
  size = 44,
  priority = false,
}: {
  name: string;
  iconPath?: string;
  primaryCategory: string;
  size?: number;
  priority?: boolean;
}) {
  if (iconPath) {
    return (
      <div
        className="relative shrink-0 overflow-hidden rounded-xl border border-border bg-subtle/60 shadow-sm"
        style={{ width: size, height: size }}
      >
        <Image
          src={assetUrl(iconPath)}
          alt={`${name} icon`}
          width={size}
          height={size}
          loading="eager"
          priority={priority}
          sizes={`${Math.max(size * 2, 96)}px`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-xl border border-border bg-subtle text-accent shadow-sm"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {primaryCategory === "Android TV Applications" ? (
        <Tv className="h-5 w-5" />
      ) : (
        <Layers className="h-5 w-5" />
      )}
    </div>
  );
}
