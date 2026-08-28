import { useLayoutEffect, useRef, useState } from 'react'

function ItemTask({ task, removeTask, toggleComplete, handleTitleTask }) {
	const { id, title, isComplete, createdAt, deadline } = task
	const [isEdit, setIsEdit] = useState(false)
	const [text, setText] = useState(title)
	const inputRef = useRef(null)

	useLayoutEffect(() => {
		if (isEdit) inputRef.current.focus()
	}, [isEdit])

	useLayoutEffect(() => {
		const textarea = inputRef.current
		textarea.style.height = 'auto'
		const newHeight = `${textarea.scrollHeight}px`
		if (textarea.style.height !== newHeight) textarea.style.height = newHeight
	}, [text])

	const handleChangeStatus = () => {
		toggleComplete(id)
	}

	const handleTextChange = ({ target }) => {
		setText(target.value)
	}

	const onDelete = () => {
		removeTask(id)
	}

	const handleIsEdit = () => {
		setIsEdit(true)
		inputRef.current.focus()
	}

	const submitForm = e => {
		e.preventDefault()
		const trimText = text.trim()
		if (!trimText) return
		setIsEdit(false)
		if (trimText === title) return
		handleTitleTask(id, trimText)
	}

	const formateDate = date => {
		return new Date(date).toLocaleString('en-US', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	const getColorDeadlineElement = deadline => {
		let colorDeadlineElement
		if (isComplete) colorDeadlineElement = 'text-gray-500'
		else if (new Date() > new Date(deadline))
			colorDeadlineElement = 'text-red-500'
		else colorDeadlineElement = 'text-black dark:text-white'
		return colorDeadlineElement
	}

	return (
		<article className="group rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
			<div className="flex items-center gap-4 mb-0.5">
				<label className="checkbox">
					<input
						onChange={handleChangeStatus}
						type="checkbox"
						checked={isComplete}
					/>
				</label>
				<form
					onBlur={submitForm}
					onSubmit={submitForm}
					className="grow leading-0"
				>
					<textarea
						rows="1"
						ref={inputRef}
						disabled={!isEdit}
						value={text}
						onChange={handleTextChange}
						className={`bg-transparent w-full resize-none border-0 outline-1 outline-offset-3 focus:outline-primary-active transition-color overflow-x-hidden min-h-3 overflow-y-hidden rounded-[5px] px-1.5 duration-300 leading-normal disabled:outline-transparent ${isComplete ? 'line-through' : ''}`}
						type="text"
					></textarea>
				</form>
				<div className="flex shrink-0 items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
					<button
						onClick={handleIsEdit}
						type="button"
						aria-label="Edit task"
						className="flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors duration-200 hover:bg-primary hover:text-white"
					>
						✏️
					</button>
					<button
						onClick={onDelete}
						type="button"
						aria-label="Delete task"
						className="flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors duration-200 hover:bg-danger hover:text-white"
					>
						🗑️
					</button>
				</div>
			</div>
			<div>
				<div className="text-[13px]">Created at: {formateDate(createdAt)}</div>
				{deadline && (
					<div
						className={`transition-colors duration-300 text-[13px] ${getColorDeadlineElement(deadline)}`}
					>
						Deadline: {formateDate(deadline)}
					</div>
				)}
			</div>
		</article>
	)
}

export default ItemTask
