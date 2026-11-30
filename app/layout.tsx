import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nerva-porto.vercel.app/"),
  title: {
    default: "Nerva | Portfolio",
    template: "%s | Nerva Portfolio",
  },
  description: "Personal portfolio of Nerva. Software Developer specializing in Next.js, Node.js, and modern web development.",
  keywords: ["Nerva", "Portfolio", "Software Developer", "Web Development", "Backend", "Frontend", "Next.js", "React", "Node.js"],
  authors: [{ name: "Nerva" }],
  creator: "Nerva",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: "Nerva | Portfolio",
    description: "Personal portfolio of Nerva. Software Developer specializing in Next.js, Node.js, and modern web development.",
    siteName: "Nerva Portfolio",
    images: [
      {
        url: "/images/nervawhite.svg",
        width: 1200,
        height: 630,
        alt: "Nerva Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nerva | Portfolio",
    description: "Personal portfolio of Nerva. Software Developer specializing in Next.js, Node.js, and modern web development.",
    images: ["/images/nervawhite.svg"],
    creator: "@Nerva",
  },
  icons: {
    icon: "/images/nervawhite.svg",
    shortcut: "/images/nervawhite.svg",
    apple: "/images/nervawhite.svg",
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ZbLhiilDbtLDyIx5eH6Jeoe1jPkXNKId-LhXG1HhLWA",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}

