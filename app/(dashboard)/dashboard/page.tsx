export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to InterviewPilot AI
        </h1>

        <p className="mt-2 text-muted-foreground">
          Practice technical interviews, track your progress, and improve your
          interview skills.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Total Interviews
          </h2>

          <p className="mt-2 text-3xl font-bold">0</p>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Completed
          </h2>

          <p className="mt-2 text-3xl font-bold">0</p>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            In Progress
          </h2>

          <p className="mt-2 text-3xl font-bold">0</p>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-sm font-medium text-muted-foreground">
            Average Score
          </h2>

          <p className="mt-2 text-3xl font-bold">0%</p>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-xl font-semibold">Recent Interviews</h2>

        <p className="mt-2 text-muted-foreground">
          You haven&apos;t started any interviews yet.
        </p>
      </div>
    </section>
  )
}
