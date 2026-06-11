import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gunjan Satish Pohokar | Engineering Portfolio",
  description: "Personal portfolio of Gunjan Satish Pohokar - IT Engineering Undergraduate & Problem Solver. Exhibiting academic timeline, key engineering projects, bento grid accomplishments, and entrance exams validation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen relative bg-[#030712] text-slate-100">
        {/* Engineering dot matrix and line grid backdrops */}
        <div className="absolute inset-0 matrix-grid pointer-events-none z-0 opacity-60"></div>
        <div className="absolute inset-0 matrix-dots pointer-events-none z-0 opacity-70"></div>
        
        {/* Vibrant Neon Glowing Mesh Gradient Blobs */}
        <div className="absolute top-[10%] left-[5%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none z-0"></div>
        <div className="absolute top-[40%] right-[5%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/10 blur-[140px] pointer-events-none z-0"></div>
        <div className="absolute top-[75%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[5%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none z-0"></div>

        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
