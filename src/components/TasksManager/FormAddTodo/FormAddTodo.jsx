import { useState } from 'react'
import DatePicker from 'react-datepicker'
import DeadlineBlock from './components/DeadlineBlock'

function FormAddTodo({ addTodo }) {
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
		addTodo(newTask)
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
			<DeadlineBlock
				onShow={showDeadline}
				isShow={isShowDeadline}
				deadline={deadline}
				handleDeadline={setDeadline}
				onCancel={cancelDeadline}
			/>
		</form>
	)
}

export default FormAddTodo
