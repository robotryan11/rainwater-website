export const metadata = {
  title: 'Rainwater — Premium Australian Harvested Water',
  description: 'Still. Sparkling. Rainwater. Harvested from the clouds of Victoria, served on the finest dining tables in Melbourne.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
