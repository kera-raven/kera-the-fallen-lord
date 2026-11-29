import "./globals.css";
export const metadata = { title: "KERA — The Fallen Lord", description: "Dark fantasy 3D portfolio" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
