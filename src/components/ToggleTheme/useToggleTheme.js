import { useCallback, useEffect, useState } from 'react'

const KEY_THEME = 'theme'

const getTheme = () => {
	const currentTheme = localStorage.getItem(KEY_THEME)
	const isPreferDark = window.matchMedia('(prefers-color-scheme:dark)').matches

	if (!currentTheme && !isPreferDark) {
		const hour = new Date().getHours()
		return hour > 6 && hour < 18 ? 'light' : 'dark'
	}

	return currentTheme ?? (isPreferDark ? 'dark' : 'light')
}

function useToggleTheme() {
	const [theme, setTheme] = useState(getTheme)

	useEffect(() => {
		localStorage.setItem(KEY_THEME, theme)
	}, [theme])

	const toggleTheme = useCallback(() => {
		setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'))
	}, [])

	return { theme, toggleTheme }
}

export default useToggleTheme
