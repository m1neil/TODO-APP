const ButtonDeleteCompleted = ({ isShow, onClick }) => {
	if (!isShow) return null

	return (
		<button
			type="button"
			onClick={onClick}
			className="inline-flex relative left-1/2 -translate-x-1/2 min-h-10 items-center justify-center rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/35"
		>
			Delete completed todos
		</button>
	)
}

export default ButtonDeleteCompleted
