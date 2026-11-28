import type { Metadata } from 'next';
import './globals.css';
import './hero.css';
export const metadata: Metadata = {title:'PowderKing | Pure Harvest, Premium Powders',description:'Discover vegetable, spice and herbal powders from PowderKing Agro Foods. Bulk supply, custom packaging and private label solutions from Varanasi, India.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
