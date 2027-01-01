import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "關於我們 | 萬祿珠寶 WANLU JADE",
  description:
    "萬祿珠寶（WANLU JADE）是瑞麗市萬祿珠寶貿易有限公司，實體位於雲南瑞麗德龍珠寶城，從事翡翠原石、半明料與成品買賣。"
};

export default function AboutPage() {
  return (
    <main>
      <Header />

      <section className="relative pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="label text-ink-muted">About</p>
            <div className="mx-auto mt-5 h-px w-12 bg-celadon" />
            <h1 className="display mt-7 text-[36px] leading-[1.1] text-ink sm:text-[52px]">
              關於我們
            </h1>
          </div>

          <div className="mt-12 space-y-6 sm:mt-16">
            <p className="serif text-[15px] leading-[1.9] text-ink-soft sm:text-[16px]">
              萬祿珠寶（WANLU JADE）是瑞麗市萬祿珠寶貿易有限公司，實體位於雲南瑞麗德龍珠寶城。我們從事翡翠原石、半明料與成品買賣，深耕翡翠行業多年。
            </p>
            <p className="serif text-[15px] leading-[1.9] text-ink-soft sm:text-[16px]">
              我們相信，看清楚，才談價格。每件貨先在自然光和燈下拍攝，裂、棉、色帶等我們看到的風險，會在成交前告訴你。原石切開前沒有人能保證結果，我們也不承諾切漲。
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
