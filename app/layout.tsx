import type {Metadata} from 'next';import type {ReactNode} from 'react';import './globals.css';
export const metadata:Metadata={title:'Meterline — LLM Cost Optimizer',description:'Find the hidden waste in your LLM API bill. Compare models, caching, batch pricing and routing.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
