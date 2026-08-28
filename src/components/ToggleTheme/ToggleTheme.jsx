function ToggleTheme({ toggleTheme }) {
	return (
		<button
			type="button"
			aria-label="Toggle theme"
			onClick={toggleTheme}
			className="relative flex h-8 w-14 items-center rounded-full border border-border bg-bg transition-all duration-300 hover:border-primary hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-slate-600 dark:hover:border-primary"
		>
			<span className="absolute top-1/2 left-1 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 dark:left-6.5">
				<span className="absolute inset-0 flex items-center justify-center transition-all duration-300 dark:scale-75 dark:rotate-90 dark:opacity-0">
					☀️
				</span>

				<span className="absolute inset-0 flex items-center justify-center scale-75 -rotate-90 opacity-0 transition-all duration-300 dark:scale-100 dark:rotate-0 dark:opacity-100">
					🌙
				</span>
			</span>
		</button>
	)
}

export default ToggleTheme
