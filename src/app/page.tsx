export default function Page() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-amber-700 mb-4">Tandoor Time</h1>
      <p className="text-gray-600 mb-6">Garam, tazaa aur lazeez — asli tandoori taste!</p>
      <div className="rounded-xl overflow-hidden shadow-md max-w-md w-full">
        {/* Hero image in /public/tandoor.jpg */}
        <img src="/tandoor.jpg" alt="Tandoor Time" className="w-full h-72 object-cover" />
      </div>
    </main>
  )
}