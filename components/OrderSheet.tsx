"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { stones as builtinStones, type Stone } from "@/data/stones";
import { ORDER_EVENT, WHATSAPP_NUMBER, type OrderEventDetail } from "@/lib/order";
import { ScrollRow } from "@/components/ScrollRow";

const PURPOSES = ["手鐲", "掛件", "收藏", "其他"] as const;
const CONTACT_TYPES = ["WhatsApp", "微信", "郵箱"] as const;

const CONTACT_PLACEHOLDER: Record<(typeof CONTACT_TYPES)[number], string> = {
  WhatsApp: "請輸入你的 WhatsApp 號碼",
  "微信": "請輸入你的微信號",
  "郵箱": "請輸入你的郵箱地址"
};

const statusLabel: Record<Stone["status"], string> = {
  AVAILABLE: "可約視頻",
  "ON HOLD": "暫留意向",
  RESERVED: "已留"
};

export function OrderSheet({ stones = builtinStones }: { stones?: Stone[] }) {
  const [open, setOpen] = useState(false);
  const [stoneId, setStoneId] = useState<string>(stones[0].id);
  const [purpose, setPurpose] = useState<string>("");
  const [contactType, setContactType] =
    useState<(typeof CONTACT_TYPES)[number]>("WhatsApp");
  const [contactValue, setContactValue] = useState("");
  const [error, setError] = useState("");
  const [orderText, setOrderText] = useState("");

  useEffect(() => {
    function onOpen(event: Event) {
      const detail = (event as CustomEvent<OrderEventDetail>).detail;
      if (detail?.stoneId && stones.some((s) => s.id === detail.stoneId)) {
        setStoneId(detail.stoneId);
      }
      setPurpose("");
      setContactValue("");
      setError("");
      setOrderText("");
      setOpen(true);
    }
    window.addEventListener(ORDER_EVENT, onOpen);
    return () => window.removeEventListener(ORDER_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  const stone = useMemo(
    () => stones.find((s) => s.id === stoneId) ?? stones[0],
    [stoneId]
  );

  const waLink = useMemo(() => {
    if (!orderText) return "";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;
  }, [orderText]);

  function handleSubmit() {
    if (!purpose) {
      setError("先選一個用途");
      return;
    }
    const value = contactValue.trim();
    if (!value) {
      setError("聯繫方式要留一個，我們才找得到你");
      return;
    }
    if (contactType === "郵箱" && !value.includes("@")) {
      setError("郵箱格式不對，再檢查一下");
      return;
    }
    setError("");
    setOrderText(
      [
        "【萬祿珠寶 WANLU JADE · 下單單】",
        `貨品：LOT ${stone.lot} ${stone.titleZh}`,
        `類型：${stone.kind} · 場口：${stone.mine} · 种水：${stone.water} · 色：${stone.colorTone} · ${stone.weight}`,
        `狀態：${statusLabel[stone.status]}（價格面議）`,
        `用途：${purpose}`,
        `我的聯繫方式：${contactType} ${value}`,
        "想先看這塊的自然光和壓燈視頻，方便安排嗎？"
      ].join("\n")
    );
  }

  if (!open) return null;

  const chipClass = (active: boolean) =>
    `flex min-h-[44px] shrink-0 items-center whitespace-nowrap border px-4 text-[13px] transition ${
      active
        ? "border-ink bg-ink text-parchment"
        : "border-ink/25 bg-white text-ink-soft hover:border-ink"
    }`;

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="下單">
      <button
        aria-label="關閉"
        className="absolute inset-0 h-full w-full bg-ink/50"
        onClick={() => setOpen(false)}
        type="button"
      />
      <div className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col bg-white shadow-catalogue sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[32rem] sm:max-w-[calc(100vw-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2">
        <div className="overflow-y-auto">
        <div className="p-5 pb-8 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label text-ink-muted">Order · 下單</p>
              <h3 className="display mt-2 text-[24px] leading-tight text-ink">
                我要這塊
              </h3>
            </div>
            <button
              aria-label="關閉下單單"
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/25 text-ink"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Stone picker */}
          <p className="label-sm mt-6 text-ink-muted">貨品 Lot</p>
          <ScrollRow
            wrapperClassName="-mr-5 sm:mr-0"
            className="mt-2 flex gap-2 overflow-x-auto pb-1 pr-5 sm:pr-0"
          >
            {stones.map((s) => (
              <button
                aria-pressed={s.id === stoneId}
                className={chipClass(s.id === stoneId)}
                key={s.id}
                onClick={() => {
                  setStoneId(s.id);
                  setOrderText("");
                }}
                type="button"
              >
                <span className="tnum">№ {s.lot}</span>
                <span className="ml-2">{s.titleZh}</span>
              </button>
            ))}
          </ScrollRow>
          <p className="serif mt-2 text-[13px] leading-[1.7] text-ink-muted">
            {stone.kind} · {stone.mine} · {stone.water} · {stone.colorTone} ·{" "}
            <span className="tnum">{stone.weight}</span> · {statusLabel[stone.status]} ·
            價格面議
          </p>

          {/* Purpose */}
          <p className="label-sm mt-6 text-ink-muted">用途 Purpose</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PURPOSES.map((p) => (
              <button
                aria-pressed={purpose === p}
                className={chipClass(purpose === p)}
                key={p}
                onClick={() => setPurpose(p)}
                type="button"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Contact */}
          <p className="label-sm mt-6 text-ink-muted">聯繫方式 Contact</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CONTACT_TYPES.map((t) => (
              <button
                aria-pressed={contactType === t}
                className={chipClass(contactType === t)}
                key={t}
                onClick={() => setContactType(t)}
                type="button"
              >
                {t}
              </button>
            ))}
          </div>
          <input
            className="mt-3 min-h-[48px] w-full border border-ink/30 bg-white px-4 text-[15px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            inputMode={contactType === "郵箱" ? "email" : contactType === "WhatsApp" ? "tel" : "text"}
            onChange={(event) => setContactValue(event.target.value)}
            placeholder={CONTACT_PLACEHOLDER[contactType]}
            type={contactType === "郵箱" ? "email" : "text"}
            value={contactValue}
          />

          {error && (
            <p className="mt-3 text-[13px] text-stamp" role="alert">
              {error}
            </p>
          )}

          {!orderText ? (
            <button
              className="btn-ink mt-7 w-full"
              onClick={handleSubmit}
              type="button"
            >
              生成訂單
            </button>
          ) : (
            <div className="mt-7">
              <p className="label-sm text-ink-muted">訂單內容 Order</p>
              <pre className="serif mt-2 whitespace-pre-wrap border border-hairline bg-parchment-soft p-4 text-[13px] leading-[1.8] text-ink-soft">
                {orderText}
              </pre>
            </div>
          )}
        </div>
        </div>

        {/* Send action stays pinned to the sheet footer once an order exists */}
        {orderText && (
          <div className="shrink-0 border-t border-hairline bg-white px-5 pb-6 pt-4 sm:px-8">
            <a
              className="btn-tiffany w-full"
              href={waLink}
              rel="noreferrer"
              target="_blank"
            >
              用 WhatsApp 發送給商家
            </a>
            <p className="mt-3 text-center text-[12px] leading-[1.7] text-ink-muted">
              點按後會跳到 WhatsApp，訂單內容已經帶好，直接發送即可。
              價格、尺寸、發貨在私聊裡確認。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
