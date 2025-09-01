export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      
      {/* Header / Navbar */}
      <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold">💰 Expense Tracker</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:underline">Dashboard</a>
          <a href="#" className="hover:underline">Reports</a>
          <a href="#" className="hover:underline">Export</a>
        </nav>
      </header>

      {/* Main content grid */}
      <main className="flex-1 container mx-auto p-6 grid gap-6 md:grid-cols-2">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 dark:bg-gray-800 text-center p-4 text-sm text-gray-600 dark:text-gray-400">
        © 2025 Expense Tracker | Built by You 🚀
      </footer>
    </div>
  );
}
