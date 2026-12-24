import "./globals.css";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import Sky from "./Sky";
import Nav from "./Nav";
import Bots from "./Bots";
import Chat from "./Chat";
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#05060A" };
export const metadata = {
  title: "Malik Ahmad — DevOps & Cloud Engineer",
  description: "DevOps & Cloud Engineer in Lahore. I build CI/CD pipelines, automate infrastructure with Ansible and add observability with ELK. Available to work with teams worldwide.",
};
export default function Layout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <Sky />
        <Nav />
        {children}
        <Bots />
        <Chat />
      </body>
    </html>
  );
}
