export default function AccountPage() {
  return (
    <main className="container-page py-8">
      <h1 className="text-2xl font-semibold">Account</h1>
      <p className="mt-2 text-slate-600">Sign in/register via backend auth endpoints to view orders and profile.</p>
      <ul className="mt-4 list-disc pl-5 text-sm text-slate-700">
        <li>POST /api/auth/register</li>
        <li>POST /api/auth/login</li>
        <li>GET /api/orders/me</li>
      </ul>
    </main>
  );
}
