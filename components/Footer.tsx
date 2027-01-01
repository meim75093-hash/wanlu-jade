import Link from "next/link";
import { Facebook, Instagram, AtSign, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline sm:mt-32">
      <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <p className="font-boutique text-[20px] tracking-[0.22em] text-ink sm:text-[22px]">
          WANLU&nbsp;JADE
        </p>
        <p className="mt-2 text-[10px] tracking-label uppercase text-ink-muted">
          萬祿珠寶 · Source Jadeite
        </p>
        <div className="mx-auto mt-6 h-px w-12 bg-celadon" />
        <p className="serif mx-auto mt-6 max-w-md text-[14px] leading-[1.85] text-ink-soft">
          缅甸翡翠原石 · 半明料 · 改口料 · 高端色料。<br />
          源头看货，视频复核，不催不绕。
        </p>
        <p className="mt-8 display-italic text-[13px] leading-[1.7] text-ink-muted">
          All stones are real. All risks are stated. All prices are private.
        </p>
        <div className="mt-10 flex items-center justify-center gap-3">
          <a aria-label="Facebook 萬祿珠寶 WANLU JADE" className="flex h-10 w-10 items-center justify-center border border-ink/40 text-ink transition hover:bg-ink hover:text-parchment" href="https://www.facebook.com/profile.php?id=61597694682540" rel="noreferrer" target="_blank">
            <Facebook className="h-4 w-4" />
          </a>
          <a aria-label="Instagram" className="flex h-10 w-10 items-center justify-center border border-ink/40 text-ink transition hover:bg-ink hover:text-parchment" href="https://www.instagram.com/xiyuanzb" rel="noreferrer" target="_blank">
            <Instagram className="h-4 w-4" />
          </a>
          <a aria-label="Threads" className="flex h-10 w-10 items-center justify-center border border-ink/40 text-ink transition hover:bg-ink hover:text-parchment" href="https://www.threads.net/@xiyuanzb" rel="noreferrer" target="_blank">
            <AtSign className="h-4 w-4" />
          </a>
          <a aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center border border-ink/40 text-ink transition hover:bg-ink hover:text-parchment" href="https://wa.me/84523946738" rel="noreferrer" target="_blank">
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <Link className="serif text-[13px] text-ink-soft transition hover:text-celadon" href="/about">
            關於我們
          </Link>
          <Link className="serif text-[13px] text-ink-soft transition hover:text-celadon" href="/purchase-notes">
            購買須知
          </Link>
          <Link className="serif text-[13px] text-ink-soft transition hover:text-celadon" href="/privacy">
            隱私說明
          </Link>
        </nav>
        <p className="mt-8 text-[10px] tracking-label uppercase text-ink-muted">
          © {new Date().getFullYear()} Wanlu Jade
        </p>
      </div>
    </footer>
  );
}
