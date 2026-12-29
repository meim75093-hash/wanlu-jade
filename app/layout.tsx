import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Bodoni_Moda, Noto_Serif_SC, ZCOOL_XiaoWei, Inter } from "next/font/google";
import "./globals.css";

const displaySerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const boutiqueSerif = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-boutique",
  display: "swap"
});

const cnSerif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cn-serif",
  display: "swap",
  preload: false
});

const cnDisplay = ZCOOL_XiaoWei({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cn-display",
  display: "swap",
  preload: false
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-ui",
  display: "swap"
});

export const metadata: Metadata = {
  title: "萬祿珠寶 WANLU JADE | 缅甸翡翠原石源头看货",
  description:
    "萬祿珠寶 WANLU JADE，全球服務——提供缅甸翡翠原石、半明料、改口料与高端色料，面向全球华人藏家。自然光视频、打灯视频、直播看货，先看清楚风险再决定。",
  keywords: [
    "翡翠原石",
    "缅甸翡翠",
    "半明料",
    "改口料",
    "翡翠直播",
    "翡翠代购",
    "jadeite rough stone",
    "Burmese jade"
  ],
  openGraph: {
    title: "萬祿珠寶 WANLU JADE",
    description: "缅甸翡翠原石源头看货，视频复核后再决定。",
    type: "website",
    locale: "zh_CN"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${displaySerif.variable} ${boutiqueSerif.variable} ${cnSerif.variable} ${cnDisplay.variable} ${sans.variable}`}
    >
      <body>
        {children}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','952706571166981');fbq('track','PageView');`}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=952706571166981&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
