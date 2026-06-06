import './globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Footer from '@/app/components/footer/footer';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Detect vulnerabilities',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			suppressHydrationWarning
			dir='ltr'
			lang='en'
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
			<body suppressHydrationWarning className='min-h-svh flex flex-col'>
				<div className='w-full h-full overflow-clip grow relative flex flex-col'>
					<div className='page_top relative z-20 grow'>{children}</div>
					<Footer />
				</div>
			</body>
		</html>
	);
}
