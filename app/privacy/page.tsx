import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "隱私說明 | 萬祿珠寶 WANLU JADE",
  description:
    "萬祿珠寶隱私說明：你提供的資料如何使用，以及本網站的 Meta（Facebook）像素說明。"
};

export default function PrivacyPage() {
  return (
    <main>
      <Header />

      <section className="relative pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="label text-ink-muted">Privacy</p>
            <div className="mx-auto mt-5 h-px w-12 bg-celadon" />
            <h1 className="display mt-7 text-[36px] leading-[1.1] text-ink sm:text-[52px]">
              隱私說明
            </h1>
          </div>

          <div className="mt-12 sm:mt-16">
            <p className="serif text-[15px] leading-[1.9] text-ink-soft sm:text-[16px]">
              你聯絡我們時提供的姓名、聯絡方式和收貨資料，只用於回覆查詢和完成訂單。本網站使用 Meta（Facebook）像素分析訪問情況和投放廣告，Meta 可能因此收到你的瀏覽資料。如需查閱或刪除你的資料，請透過 WhatsApp 與我們聯絡。
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
