import { useState } from 'react'
import DatePicker from 'react-datepicker'
import './Datepicker.css'

function FormAddTask({ addTask }) {
	const [title, setTitle] = useState('')
	const [deadline, setDeadline] = useState('')
	const [isShowDeadline, setIsShowDeadline] = useState(false)

	const onSubmit = e => {
		e.preventDefault()
		const titleTrim = title.trim()
		if (!titleTrim) return
		const newTask = {
			title: titleTrim,
			isComplete: false,
			deadline: deadline ? new Date(deadline).toISOString() : null,
		}
		addTask(newTask)
		setTitle('')
		setDeadline('')
		setIsShowDeadline(false)
	}

	const showDeadline = () => {
		setIsShowDeadline(true)
	}

	const cancelDeadline = () => {
		setIsShowDeadline(false)
		setDeadline('')
	}

	return (
		<form
			method="POST"
			onSubmit={onSubmit}
			className="not-last:mb-5"
		>
			<div className="flex outline-2 outline-offset-2 outline-transparent has-[input:focus]:outline-primary-active rounded-xl transition-[outline-color] mb-2.5">
				<input
					value={title}
					type="text"
					name="task"
					onChange={e => setTitle(e.target.value)}
					placeholder="Добавить задачу..."
					className="h-13 w-full rounded-left border border-border bg-surface px-4 text-text placeholder:text-text-muted transition-all duration-300 outline-none"
				/>

				<button
					type="submit"
					aria-label="Добавить задачу"
					className="button-plus rounded-right"
				></button>
			</div>
			{!isShowDeadline && (
				<button
					onClick={showDeadline}
					type="button"
					className="inline-flex min-h-10 items-center justify-center rounded-xl border border-primary/35 bg-primary/8 px-3.5 py-2 text-sm font-semibold leading-tight text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
				>
					+ Add deadline
				</button>
			)}
			{isShowDeadline && (
				<>
					<div className="flex gap-x-2 items-center">
						<div className="shrink-0">Deadline:</div>
						<DatePicker
							selected={deadline}
							timeIntervals={30}
							showTimeSelect
							onChange={setDeadline}
							dateFormat="MM/d/yyyy h:mm aa"
						/>
						<button
							className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-semibold leading-tight text-text-secondary transition-all duration-200 hover:border-danger hover:bg-danger hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30"
							onClick={cancelDeadline}
							type="button"
						>
							Cancel
						</button>
					</div>
				</>
			)}
		</form>
	)
}

export default FormAddTask
