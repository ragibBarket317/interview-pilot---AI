'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const navigation = [
  {
    label: 'Dashboard',
    href: '/dashboard',
  },
  {
    label: 'Interviews',
    href: '/dashboard/interviews',
  },
  {
    label: 'History',
    href: '/dashboard/history',
  },
  {
    label: 'Settings',
    href: '/dashboard/settings',
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-background lg:block">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">InterviewPilot</h2>
      </div>

      <nav className="space-y-1 p-4">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`)

          console.log(isActive)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
