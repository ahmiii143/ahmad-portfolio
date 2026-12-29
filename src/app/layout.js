import "./globals.css";
import Crew from "./crew/Crew";
export const metadata={title:"Malik Ahmad — DevOps & Cloud Engineer",description:"DevOps & Cloud Engineer in Lahore. I build CI/CD pipelines, automate infrastructure with Ansible and add observability with ELK."};
export default function RootLayout({children}){return <html lang="en"><body>{children}<Crew/></body></html>}
