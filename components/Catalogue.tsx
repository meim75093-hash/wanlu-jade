"use client";

import { useMemo, useState } from "react";
import { stones as builtinStones, type Stone } from "@/data/stones";
import { StoneCard } from "@/components/StoneCard";
import { ScrollRow } from "@/components/ScrollRow";

type FacetKey = "mine" | "water" | "colorTone" | "kind";

const FACETS: { key: FacetKey; label: string; en: string; options: string[] }[] = [
  {
    key: "mine",
    label: "場口",
    en: "Origin",
    options: ["木那", "會卡", "帕敢", "莫西沙", "大馬坎", "後江", "瑞麗市場"]
  },
  {
    key: "water",
    label: "种水",
    en: "Texture",
    options: ["玻璃種", "高冰", "冰種", "糯冰", "糯種", "豆種"]
  },
  {
    key: "colorTone",
    label: "色",
    en: "Colour",
    options: ["陽綠", "紫羅蘭", "黃翡", "紅翡", "墨翠", "晴底", "無色/白"]
  },
  {
    key: "kind",
    label: "類型",
    en: "Type",
    options: ["原石", "半明料", "改口料", "開窗料", "成品"]
  }
];

const ALL = "全部";

export function Catalogue({ stones = builtinStones }: { stones?: Stone[] }) {
  const [selected, setSelected] = useState<Record<FacetKey, string>>({
    mine: ALL,
    water: ALL,
    colorTone: ALL,
    kind: ALL
  });

  // 篩選值：既有清單打底（順序不變），表格數據裡出現的新值自動追加，
  // 之後在表格填新種水/新色就能直接篩，不用改代碼。
  const facets = useMemo(
    () =>
      FACETS.map((facet) => {
        const extras = Array.from(
          new Set(
            stones
              .map((stone) => stone[facet.key])
              .filter((v) => v && !facet.options.includes(v))
          )
        );
        return { ...facet, options: [...facet.options, ...extras] };
      }),
    [stones]
  );

  const filtered = useMemo(
    () =>
      stones.filter((stone) =>
        facets.every(
          (facet) =>
            selected[facet.key] === ALL || stone[facet.key] === selected[facet.key]
        )
      ),
    [selected, stones, facets]
  );

  const isFiltering = facets.some((facet) => selected[facet.key] !== ALL);

  function clearAll() {
    setSelected({ mine: ALL, water: ALL, colorTone: ALL, kind: ALL });
  }

  return (
    <div>
      {/* Filter bar — mobile first: each facet row scrolls horizontally */}
      <div className="border-y border-hairline py-5 sm:py-6" aria-label="按場口、种水、色、類型篩選">
        <div className="space-y-4">
          {facets.map((facet) => (
            <div className="flex items-start gap-3" key={facet.key}>
              <span className="label-sm w-10 shrink-0 pt-3.5 text-ink-muted">
                {facet.label}
              </span>
              <ScrollRow
                wrapperClassName="-mr-5 min-w-0 flex-1 sm:mr-0"
                className="flex gap-2 overflow-x-auto pb-1 pr-5 sm:flex-wrap sm:pr-0"
                role="group"
                aria-label={facet.label}
              >
                {[ALL, ...facet.options].map((option) => {
                  const active = selected[facet.key] === option;
                  return (
                    <button
                      aria-pressed={active}
                      className={`flex min-h-[44px] shrink-0 items-center whitespace-nowrap border px-4 text-[13px] transition ${
                        active
                          ? "border-ink bg-ink text-parchment"
                          : "border-ink/25 bg-white text-ink-soft hover:border-ink"
                      }`}
                      key={option}
                      onClick={() =>
                        setSelected((prev) => ({ ...prev, [facet.key]: option }))
                      }
                      type="button"
                    >
                      {option}
                    </button>
                  );
                })}
              </ScrollRow>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="tnum text-[11px] tracking-label uppercase text-ink-muted">
            共 {filtered.length} 塊 · {filtered.length} of {stones.length} lots
          </p>
          {isFiltering && (
            <button
              className="min-h-[44px] px-2 text-[12px] tracking-wide2 text-ink underline underline-offset-4"
              onClick={clearAll}
              type="button"
            >
              清除篩選
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="mt-4 space-y-20 sm:space-y-28 lg:space-y-36">
          {filtered.map((stone: Stone, index: number) => (
            <StoneCard index={index} key={stone.id} stone={stone} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="serif text-[16px] leading-[1.85] text-ink-soft">
            這一組篩選暫時沒有在架的料子。
            <br />
            換一組看看，或者直接告訴我們你想要的場口、种水和顏色，我們幫你找。
          </p>
          <button className="btn-outline mt-8" onClick={clearAll} type="button">
            清除篩選
          </button>
        </div>
      )}
    </div>
  );
}
