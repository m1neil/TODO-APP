import { useLayoutEffect, useRef } from 'react'
import DatePicker from 'react-datepicker'

const FormEditTodo = ({
	title,
	onSubmit,
	deadline,
	handleChangeTitle,
	handleChangeDeadline,
}) => {
	const textareaRef = useRef(null)

	useLayoutEffect(() => {
		const textarea = textareaRef.current
		if (!textarea) return
		const lengthString = textarea.value.length
		textarea.setSelectionRange(lengthString, lengthString)
		textarea.focus()
	}, [])

	useLayoutEffect(() => {
		const textarea = textareaRef.current
		if (!textarea) return
		textarea.style.height = 'auto'
		const newHeight = `${textarea.scrollHeight}px`
		if (textarea.style.height !== newHeight) textarea.style.height = newHeight
	}, [title])

	return (
		<form
			onSubmit={onSubmit}
			className="grow not-last:mb-2.5 grid grid-cols-[minmax(240px,1fr)_minmax(auto,94px)] gap-3"
		>
			<textarea
				rows="1"
				name="title"
				ref={textareaRef}
				value={title}
				onChange={handleChangeTitle}
				className="col-span-2 bg-transparent w-full resize-none border-0 outline-1 outline-offset-3 focus:outline-primary-active transition-color overflow-x-hidden min-h-5 overflow-y-hidden rounded-[5px] px-1.5 py-1 duration-300 leading-normal disabled:outline-transparent"
				type="text"
			></textarea>
			<div className="relative">
				<DatePicker
					placeholderText="mm/dd/yyyy hh:mm"
					selected={deadline ? new Date(deadline) : ''}
					timeIntervals={30}
					showTimeSelect
					onChange={handleChangeDeadline}
					dateFormat="MM/d/yyyy h:mm aa"
				/>
			</div>

			<button
				type="submit"
				aria-label="Edit task"
				className="flex size-9 h-full w-full px-2.5 items-center justify-center rounded-lg text-black font-bold transition-colors duration-300 bg-green-400 hover:bg-green-500 hover:text-white"
			>
				Save
			</button>
		</form>
	)
}

export default FormEditTodo
