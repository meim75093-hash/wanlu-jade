import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "購買須知 | 萬祿珠寶 WANLU JADE",
  description:
    "萬祿珠寶購買須知：看貨與下單、鑑定、付款、運送與關稅、退換貨安排。"
};

const sections: { heading: string; body: string }[] = [
  {
    heading: "看貨與下單",
    body: "透過 WhatsApp、LINE 或 Telegram 預約視頻看貨。確認貨號、價格和費用後再付款。"
  },
  {
    heading: "鑑定",
    body: "成品附正規檢測機構出具的鑑定證書，可按證書編號或掃描證書二維碼在出具機構官網查驗。原石和半明料一般不附成品鑑定結論，請以看貨判斷自行評估。"
  },
  {
    heading: "付款",
    body: "付款方式與收款資料將在確認訂單時提供。付款前請核對收款戶名是否為「瑞麗市萬祿珠寶貿易有限公司」，不符請勿匯款。"
  },
  {
    heading: "運送與關稅",
    body: "貨品由瑞麗寄出。物流方式、時效與運費在下單前按目的地確認；目的地的關稅與稅費由買方負擔。能否寄往你的國家或地區，下單前請先向我們確認。"
  },
  {
    heading: "退換貨",
    body: "成品收到後 7 天內，如與描述或證書不符，可申請退換；如屬我方問題，來回運費由我方負擔。原石、半明料與切割後的貨品不設退換。此條款不影響你依當地法律享有的權利。"
  }
];

export default function PurchaseNotesPage() {
  return (
    <main>
      <Header />

      <section className="relative pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="label text-ink-muted">Purchase Notes</p>
            <div className="mx-auto mt-5 h-px w-12 bg-celadon" />
            <h1 className="display mt-7 text-[36px] leading-[1.1] text-ink sm:text-[52px]">
              購買須知
            </h1>
          </div>

          <div className="mt-12 sm:mt-16">
            {sections.map((section, index) => (
              <div className={index === 0 ? "" : "mt-10"} key={section.heading}>
                <h2 className="display text-[20px] leading-[1.3] text-ink sm:text-[22px]">
                  {section.heading}
                </h2>
                <p className="serif mt-3 text-[15px] leading-[1.9] text-ink-soft sm:text-[16px]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
