import CustomCursor from '@/components/CustomCursor'
import { AuthProvider } from '@/context/AuthContext'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
    title: 'Nath Dental Care | Shevgaon Dental Clinic',
    description: 'Advanced, gentle dental care on Paithan Road, Shevgaon. Book your appointment today at Nath Dental Care.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                <CustomCursor />
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    )
}
