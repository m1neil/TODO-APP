import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import DeadlineBlock from './components/DeadlineBlock'

function FormAddTodo({ addTodo }) {
	const [title, setTitle] = useState('')
	const [deadline, setDeadline] = useState('')
	const [isShowDeadline, setIsShowDeadline] = useState(false)
	const [isListening, setIsListening] = useState(false)
	// Экземпляр объекта класса управление микрофоном
	const [recognition, setRecognition] = useState(null)
	const listeningText = useRef('')
	const inputRef = useRef(null)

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

	const stopListening = () => {
		if (!recognition) return
		recognition.stop()
		setIsListening(false)
	}

	const beginListening = () => {
		if (!recognition) return
		recognition.start()
		setIsListening(true)
	}

	const handleToggleIsListening = () => {
		if (!recognition) return
		if (isListening) stopListening()
		else beginListening()
	}

	useLayoutEffect(() => {
		const input = inputRef.current
		if (!input) return
		input.focus()
		const lengthString = input.value.length
		input.setSelectionRange(lengthString, lengthString)
		input.scrollLeft = input.scrollWidth
	}, [title])

	useEffect(() => {
		const SpeechRecognition =
			window.SpeechRecognition || window.webkitSpeechRecognition
		if (!SpeechRecognition) return

		const instanceSpeechRecognition = new SpeechRecognition()
		instanceSpeechRecognition.lang = 'ru-RU'
		instanceSpeechRecognition.continuous = true
		instanceSpeechRecognition.interimResults = true

		instanceSpeechRecognition.onresult = e => {
			const { resultIndex, results } = e
			let finalString = '',
				tempString = ''

			for (let i = resultIndex; i < results.length; i++) {
				const transcript = results[i][0].transcript
				if (e.results[i].isFinal) {
					finalString += transcript
				} else {
					tempString += transcript
				}
			}

			if (finalString) {
				listeningText.current += finalString
				setTitle(listeningText.current)
			} else if (tempString) {
				setTitle(listeningText.current + tempString)
			}
		}

		instanceSpeechRecognition.onerror = event => {
			if (recognition) recognition.stop()
			console.error(event.error)
		}

		instanceSpeechRecognition.onend = () => {
			if (isListening) recognition.start()
		}

		// eslint-disable-next-line react-hooks/set-state-in-effect
		setRecognition(instanceSpeechRecognition)

		return () => {
			if (recognition) recognition.stop()
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isListening])

	return (
		<form
			method="POST"
			onSubmit={onSubmit}
			className="not-last:mb-5"
		>
			<div className="flex outline-2 outline-offset-2 outline-transparent has-[input:focus]:outline-primary-active rounded-xl transition-[outline-color] mb-2.5">
				<input
					ref={inputRef}
					value={title}
					type="text"
					name="task"
					onChange={e => {
						setTitle(e.target.value)
						listeningText.current = e.target.value
					}}
					placeholder="Добавить задачу..."
					className="h-13 w-full rounded-left border border-border bg-surface px-4 text-text placeholder:text-text-muted transition-all duration-300 outline-none"
				/>
				<button
					type="button"
					onClick={handleToggleIsListening}
					className={`${isListening ? 'bg-red-600 border-red-600 text-gray-200 hover:bg-red-700 hover:border-red-700' : 'border-border bg-surface hover:bg-surface-hover text-gray-400 hover:text-primary '} relative flex min-h-full w-11 shrink-0 items-center justify-center self-stretch border-y text-[25px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30`}
					aria-label="toggle listening"
				>
					<span
						className={`${isListening ? 'opacity-0' : ''} --icon-microphone-on  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-1/2 transition-opacity duration-200`}
					></span>
					<span
						className={`${isListening ? 'opacity-100' : 'opacity-0'} --icon-microphone-off absolute top-1/2 left-1/2 -translate-x-1/2 -translate-1/2 transition-opacity duration-200`}
					></span>
				</button>
				<button
					type="submit"
					disabled={isListening}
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
