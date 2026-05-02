// app/page.jsx — redirect root to login
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/login');
}