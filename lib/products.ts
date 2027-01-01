import { stones as builtinStones, type Stone } from "@/data/stones";

/**
 * 商品庫來源：Google 表格「萬祿珠寶-商品庫」（發佈到網路的 CSV 唯讀連結）。
 *
 * 表格建好後，把 CSV 連結填進 SHEET_CSV_URL，或在 Vercel 用環境變數
 * PRODUCTS_SHEET_CSV_URL 覆蓋。連結為空、讀不到、或表格是空的時候，
 * 一律回退到內建 data/stones.ts，網站不會空白。
 *
 * 表格欄位（第一行）：貨號｜場口｜種水｜色｜類型｜重量｜狀態｜封面圖｜更多圖片｜備註
 * - 狀態填「下架」就不顯示；其餘（在架/空白）都顯示。
 * - 封面圖、更多圖片可填站內路徑（/stones/xxx.jpg）或 Google Drive 分享連結
 *   （自動轉成可顯示的直鏈）；更多圖片用逗號分隔。
 * - 貨號與內建資料相同（001/002/003/WL1001）時，標題、規格、英文說明等
 *   表格沒有的欄位由內建資料補齊，表格欄位以表格為準。
 */
const SHEET_CSV_URL =
  process.env.PRODUCTS_SHEET_CSV_URL ??
  "https://docs.google.com/spreadsheets/d/19xd0LTDHjuvh7MjKRtT_QIHwVm6v0pnXZdqbPra2r2c/export?format=csv&gid=0";

export const PRODUCTS_REVALIDATE_SECONDS = 300;

const KIND_EN: Record<string, string> = {
  "原石": "Raw",
  "半明料": "Semi-cut",
  "改口料": "Reworked",
  "開窗料": "Windowed",
  "开窗料": "Windowed",
  "成品": "Finished"
};

/** Google Drive 分享連結 → 可直接顯示的圖片直鏈；其他值原樣返回。 */
export function toImageSrc(raw: string): string {
  const v = raw.trim();
  if (!v) return v;
  const fileMatch = v.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (fileMatch) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1600`;
  }
  if (v.includes("drive.google.com")) {
    const idMatch = v.match(/[?&]id=([A-Za-z0-9_-]{10,})/);
    if (idMatch) {
      return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1600`;
    }
  }
  return v;
}

/** 最小 CSV 解析：支援引號欄位、欄位內逗號與換行、CRLF。 */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

function rowToStone(rec: Record<string, string>): Stone | null {
  const lot = (rec["貨號"] ?? "").trim();
  if (!lot) return null;
  if ((rec["狀態"] ?? "").trim() === "下架") return null;

  const base = builtinStones.find((s) => s.lot === lot);
  const mine = (rec["場口"] ?? "").trim() || base?.mine || "";
  const water = (rec["種水"] ?? "").trim() || base?.water || "";
  const colorTone = (rec["色"] ?? "").trim() || base?.colorTone || "";
  const kind = (rec["類型"] ?? "").trim() || base?.kind || "";
  const weight = (rec["重量"] ?? "").trim() || base?.weight || "";
  const coverRaw = (rec["封面圖"] ?? "").trim();
  const cover = coverRaw ? toImageSrc(coverRaw) : base?.cover ?? "";
  const gallery = (rec["更多圖片"] ?? "")
    .split(/[,，、]/)
    .map((v) => toImageSrc(v))
    .filter((v) => v !== "");
  const note = (rec["備註"] ?? "").trim() || base?.note || "";

  if (base) {
    return { ...base, mine, water, colorTone, kind, weight, cover, note, gallery };
  }

  const kindEn = KIND_EN[kind];
  const titleMain = [water, colorTone, kind].filter(Boolean).join("");
  return {
    id: `sheet-${lot.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    lot,
    titleZh:
      [mine, titleMain].filter(Boolean).join(" · ") || `LOT ${lot}`,
    titleEn: "",
    category: kindEn ? `${kind} · ${kindEn}` : kind,
    origin:
      mine === ""
        ? ""
        : mine.includes("市場") || mine.includes("場口") || mine.includes("场口")
          ? mine
          : `${mine}場口`,
    mine,
    water,
    colorTone,
    kind,
    weight,
    cover,
    gallery,
    estimate: "面议",
    status: "AVAILABLE",
    videoNote: "",
    note,
    noteEn: "",
    specs: { shell: "", color: "", light: "", cut: "" }
  };
}

export async function getProducts(): Promise<Stone[]> {
  if (!SHEET_CSV_URL) return builtinStones;
  try {
    const res = await fetch(SHEET_CSV_URL, {
      next: { revalidate: PRODUCTS_REVALIDATE_SECONDS }
    });
    if (!res.ok) return builtinStones;
    const rows = parseCsv(await res.text());
    if (rows.length < 2) return builtinStones;
    const headers = rows[0].map((h) => h.trim());
    const items: Stone[] = [];
    for (const r of rows.slice(1)) {
      const rec: Record<string, string> = {};
      headers.forEach((h, i) => {
        rec[h] = (r[i] ?? "").trim();
      });
      const stone = rowToStone(rec);
      if (stone) items.push(stone);
    }
    return items.length > 0 ? items : builtinStones;
  } catch {
    return builtinStones;
  }
}
