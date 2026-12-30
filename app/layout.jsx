import '../src/index.css'
import '../src/App.css'

export const metadata = {
  title: 'Oddora — Independent Creative Studio',
  description:
    'Oddora is an independent creative studio building distinctive brands and digital experiences.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
