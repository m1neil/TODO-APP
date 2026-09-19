const FilterTodos = ({ filter, handleFilter }) => {
	const buttons = [
		{
			title: 'All',
			filter: 'all',
		},
		{
			title: 'Completed',
			filter: 'completed',
		},
		{
			title: 'Active',
			filter: 'active',
		},
	]

	const getClassButton = currentFilter => {
		const isActive = currentFilter === filter

		return [
			'rounded-lg border px-3 py-2.5 sm:py-2 text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30',
			isActive
				? 'border-primary bg-primary text-white shadow-sm dark:border-primary dark:bg-primary dark:text-white'
				: 'border-border bg-surface text-text-secondary hover:bg-surface-hover hover:text-text dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white',
		].join(' ')
	}

	return (
		<div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
			{buttons.map(({ filter, title }) => (
				<button
					className={getClassButton(filter)}
					onClick={() => handleFilter(filter)}
					key={filter}
					type="button"
				>
					{title}
				</button>
			))}
		</div>
	)
}

export default FilterTodos
