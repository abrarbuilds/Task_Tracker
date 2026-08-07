import './globals.css'

export const metadata = {
  title: 'Task Tracker',
  description: 'A simple Next.js task tracker with local storage persistence.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
