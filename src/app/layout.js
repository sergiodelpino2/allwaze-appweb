import "./globals.scss";

import config from "@/lib/config";

export const metadata = config.metadata;

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}