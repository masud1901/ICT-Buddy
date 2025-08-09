import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
    title: 'ICT Buddy - Learning Made Simple & Fun',
    description:
        'Interactive learning platform for HSC ICT students. Master programming, databases, web development, and networks with gamified lessons, expert instructors, and progress tracking.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="min-h-screen" suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
