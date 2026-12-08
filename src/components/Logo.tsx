import Image from "next/image";
export function LogoFull({ className = "", width = 220 }: { className?: string; width?: number }) {
  return <Image src="/brand/logo-full.png" alt="VELD AND OAK" width={1123} height={790} style={{ width, height: "auto" }} className={className} priority />;
}
export function LogoWordmark({ width = 190 }: { width?: number }) {
  return <Image src="/brand/logo-wordmark.png" alt="VELD AND OAK" width={1067} height={166} style={{ width, height: "auto" }} priority />;
}
export function LogoEmblem({ width = 120 }: { width?: number }) {
  return <Image src="/brand/logo-emblem.png" alt="" width={720} height={351} style={{ width, height: "auto" }} />;
}
