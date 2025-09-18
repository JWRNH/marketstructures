import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Market Structures</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Understanding economic market types</p>
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end space-x-4">
            <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
              Home
            </Link>
            <Link
              href="/monopoly"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
              Monopoly
            </Link>
            <Link
              href="/perfect-competition"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
              Perfect Competition
            </Link>
            <Link
              href="/monopolistic-competition"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
              Monopolistic Competition
            </Link>
            <Link
              href="/oligopoly"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
              Oligopoly
            </Link>
            <Link
              href="/contestable-markets"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
            >
              Contestable Markets
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} Market Structures Educational Website. All rights reserved.
              </p>
            </div>

            <div className="text-center md:text-right">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Credits</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Website produced and developed by{" "}
                <span className="font-medium text-indigo-600 dark:text-indigo-400">Kaled Jawarneh</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
