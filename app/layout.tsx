import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FeedbackRouter — Route customer feedback to the right Slack channels',
  description: 'Automatically analyze customer feedback and route it to the right Slack channels based on keywords and sentiment. Built for product managers and customer success teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d2a6d7e3-1a3c-4394-99c0-3ed096f4b571"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
