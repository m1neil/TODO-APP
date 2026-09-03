export const formatDate = (date, local = 'en-US', settings = null) => {
	const defaultSettings = {
		day: '2-digit',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	}

	return new Date(date).toLocaleString(
		local,
		settings ? settings : defaultSettings,
	)
}
