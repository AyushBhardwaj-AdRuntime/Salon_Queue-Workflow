export function Header() {
  return (
    <header className="text-center mb-8 animate-fade-in">
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="p-3 rounded-full bg-primary/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 text-primary"
          >
            <circle cx="6" cy="6" r="3"></circle>
            <path d="M8.12 8.12 12 12"></path>
            <path d="M20 4 8.12 15.88"></path>
            <circle cx="6" cy="18" r="3"></circle>
            <path d="M14.8 14.8 20 20"></path>
          </svg>
        </div>
      </div>
      <h1 className="text-3xl md:text-4xl font-serif font-semibold tracking-tight mb-2">
        Salon Queue Manager
      </h1>
      <p className="text-muted-foreground max-w-md mx-auto">
        Efficiently manage your customer waiting list with real-time updates
      </p>
    </header>
  );
}
