import DatePicker from 'react-datepicker'

const DeadlineBlock = ({
	isShow,
	deadline,
	handleDeadline,
	onShow,
	onCancel,
}) => {
	if (!isShow) {
		return (
			<button
				onClick={onShow}
				type="button"
				className="inline-flex min-h-10 items-center justify-center rounded-xl border border-primary/35 bg-primary/8 px-3.5 py-2 text-sm font-semibold leading-tight text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
			>
				+ Add deadline
			</button>
		)
	}

	return (
		<div className="flex gap-x-2 items-center">
			<div className="shrink-0">Deadline:</div>
			<DatePicker
				selected={deadline}
				timeIntervals={30}
				showTimeSelect
				onChange={handleDeadline}
				dateFormat="MM/d/yyyy h:mm aa"
			/>
			<button
				className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-semibold leading-tight text-text-secondary transition-all duration-200 hover:border-danger hover:bg-danger hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30"
				onClick={onCancel}
				type="button"
			>
				Cancel
			</button>
		</div>
	)
}

export default DeadlineBlock
