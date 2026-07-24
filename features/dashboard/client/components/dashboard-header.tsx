import { UserDropdown } from '@/features/auth/client/components/user-dropdown'

export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      <div>
        <h1 className="text-xl font-semibold">InterviewPilot AI</h1>
      </div>

      <UserDropdown />
    </header>
  )
}
