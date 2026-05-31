import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const SITE_URL = "https://controle-remoto.maestrosdaia.com";
const TITLE = "Controle Remoto do Claude Code — programe de qualquer lugar";
const DESCRIPTION =
  "Dispare deploys do celular, agende tarefas noturnas, receba um push quando o build quebra e retome o trabalho de qualquer dispositivo. O Claude Code continua trabalhando mesmo quando você sai da frente do computador.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Controle Remoto · Claude Code",
  keywords: [
    "Claude Code",
    "controle remoto",
    "RemoteTrigger",
    "push notification",
    "cron",
    "webhooks",
    "agente de código",
    "deploy do celular",
    "automação de desenvolvimento",
  ],
  authors: [{ name: "Maestros da IA" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Controle Remoto · Claude Code",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Controle Remoto do Claude Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F5F1E8",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é o Controle Remoto do Claude Code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É o conjunto de recursos que permite acionar, agendar e monitorar sessões do Claude Code à distância — por push notification, webhooks, RemoteTrigger e agendamento via cron — sem precisar estar na frente do computador.",
      },
    },
    {
      "@type": "Question",
      name: "Preciso deixar o computador ligado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A sessão roda no ambiente onde o Claude Code está hospedado. Você dispara, agenda e acompanha remotamente; o trabalho continua mesmo com você longe da máquina.",
      },
    },
    {
      "@type": "Question",
      name: "Como recebo avisos quando algo termina ou quebra?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O Claude Code envia um push notification no fim de uma tarefa, quando um build falha ou quando precisa da sua decisão. Você responde do celular e a sessão continua.",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${newsreader.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
