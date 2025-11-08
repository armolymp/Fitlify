export function ChatHeader() {
  return (
    <header className="border-b border-border bg-card p-4 shadow-sm">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">F</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Fitlify</h1>
            <p className="text-sm text-muted-foreground">Your AI Fitness Guide</p>
          </div>
        </div>
      </div>
    </header>
  )
}
