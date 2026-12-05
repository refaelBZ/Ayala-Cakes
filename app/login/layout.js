// Private admin login: keep it out of search results.
export const metadata = {
  title: 'כניסה לניהול',
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }) {
  return children;
}
