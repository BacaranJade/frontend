// app/layout.jsx
import './globals.css';

export const metadata = {
  title: 'Auth System — Semi Final Exam',
  description: 'Next.js + Laravel Bearer Token Auth',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}