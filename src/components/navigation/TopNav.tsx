"use client"

export const TopNav = () => {
  return (
    <header className="flex items-center justify-between padding-y-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <div className="flex items-center gap-4">
        <span className="font-bold text-lg tracking-wider">ARRiSE Canvas</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            aria-label="User menu"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m20 16-4-4-1.4 1.4a2 2 0 0 0 2.8 2.8l1.4-1.4A2 2 0 0 0 22 12a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2a2 2 0 0 0 2 2h6.66l-1.4 1.4a2 2 0 0 0 0 2.8z" />
            </svg>
          </button>

          <ul className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 px-1 ring-1 ring-black ring-opacity-5%">
            <li>
              <a href="/settings" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                Settings
              </a>
            </li>
            <li>
              <a href="/login?logout" className="block px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-800">
                Sign Out
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}