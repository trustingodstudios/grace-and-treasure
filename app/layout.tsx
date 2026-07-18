import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"Grace & Treasure | Faithful Finds, Meaningful Living", description:"Follow Shelby’s journey through faith, family, reselling, creativity, and everyday stewardship—and join her notes by email.", icons:{icon:"grace-treasure-icon.png",shortcut:"grace-treasure-icon.png"} };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
