import '../styles/globals.css'
import Providers from './providers'
import LayoutChrome from '../components/LayoutChrome'

export const metadata = {
  title: 'Anon - eCommerce Website',
  description: 'Anon eCommerce Website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/assets/images/logo/favicon.ico" type="image/x-icon" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning={true}>
        <Providers>
          <LayoutChrome>{children}</LayoutChrome>
        </Providers>
        <script
          type="module"
          src="https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.esm.js"
          defer
        ></script>
      </body>
    </html>
  )
}
