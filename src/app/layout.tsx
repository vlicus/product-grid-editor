import './globals.css'
import { Providers } from './providers'
import { ToastContainer } from '@/components/ui/ToastContainer'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Product Grid Editor',
    description: 'Drag-and-drop editor for building product grids with row templates',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`antialiased`} suppressHydrationWarning>
                <Providers>
                    {children}
                    <ToastContainer />
                </Providers>
            </body>
        </html>
    )
}
