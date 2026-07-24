import type { ReactNode } from 'react'

import { DashboardLayout } from '@/features/dashboard/client/components/dashboard-layout'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return <DashboardLayout>{children}</DashboardLayout>
}
