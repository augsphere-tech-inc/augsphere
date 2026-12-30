import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Augsphere Technology Inc., home">
      <Image src="/brand/mark.webp" alt="" width={386} height={400} priority />
      <span className="logo-text">
        <span className="logo-name">Augsphere</span>
        <span className="logo-legal">Technology Inc.</span>
      </span>
    </Link>
  );
}
