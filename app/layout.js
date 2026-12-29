export const metadata = {
  title: 'Same-Day Garage Door Repair | Fast Local Service',
  description: 'Get a reliable garage door tech today in high-demand areas. Book or get a quote in minutes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, background: '#f8fafc' }}>
        {children}
      </body>
    </html>
  );
}
