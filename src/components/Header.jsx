import { ToggleTheme } from './ToggleTheme'

function Header({ toggleTheme }) {
	return (
		<header
			data-element-fixed
			className="sticky top-0 z-50 border-b border-border bg-surface/90 transition-colors duration-00 backdrop-blur-md"
		>
			<div className="container flex min-h-15 items-center justify-between py-3">
				<h1 className="text-2xl font-bold transition-colors duration-300 tracking-tight text-text">
					Todo
				</h1>
				<ToggleTheme toggleTheme={toggleTheme} />
			</div>
		</header>
	)
}

export default Header
