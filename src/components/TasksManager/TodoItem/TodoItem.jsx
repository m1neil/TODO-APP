import { useCallback, useEffect, useRef, useState } from 'react'
import { formatDate } from '@/helpers/formatDate'
import { useSortable } from '@dnd-kit/sortable'
import FormEditTodo from './component/FormEditTodo'
import Checkbox from '@/components/Checkbox'
import CreatedAtBlock from './component/CreatedAtBlock'
import DeadlineBlock from './component/DeadlineBlock'
import TitleTodo from './component/TitleTodo'
import ButtonEditTodo from './component/ButtonEditTodo'
import ButtonDeleteTodo from './component/ButtonDeleteTodo'
import { getColorDeadlineElement } from '@/helpers/todoHelpers'

function TodoItem({ todo, removeTodo, toggleComplete, handleTodoUpdate }) {
	const { id, isComplete, createdAt } = todo
	const [isEdit, setIsEdit] = useState(false)
	const [title, setTitle] = useState(todo.title)
	const [deadline, setDeadline] = useState(todo.deadline ?? null)
	const blockRef = useRef(null)

	const submitForm = useCallback(
		e => {
			if (e.type === 'submit') e.preventDefault()
			const trimText = title.trim()
			if (!trimText) return
			setIsEdit(false)
			if (trimText === todo.title && deadline === todo.deadline) return
			handleTodoUpdate(id, trimText, deadline)
		},
		[title, deadline, id, handleTodoUpdate, todo.title, todo.deadline],
	)

	const handleClickBlock = useCallback(
		e => {
			if (
				blockRef.current &&
				!blockRef.current.contains(e.target) &&
				!e.target.closest('.react-datepicker-popper')
			) {
				submitForm(e)
			}
		},
		[submitForm],
	)

	useEffect(() => {
		if (isEdit) {
			document.addEventListener('click', handleClickBlock)
		}
		return () => document.removeEventListener('click', handleClickBlock)
	}, [isEdit, handleClickBlock])

	const {
		setNodeRef,
		listeners,
		attributes,
		transform,
		transition,
		isDragging,
	} = useSortable({ id })

	const styles = {
		transform: transform
			? `translate(${transform.x}px, ${transform.y}px)`
			: undefined,
		transition,
		zIndex: isDragging ? 1 : 'auto',
	}

	return (
		<article
			ref={setNodeRef}
			style={styles}
			className="group not-last:mb-0.5"
			{...attributes}
		>
			<div
				ref={blockRef}
				className="flex items-center gap-4 rounded-xl transition-all duration-300 border border-border bg-surface p-4 hover:border-primary/40 hover:shadow-md"
			>
				<button
					type="button"
					className="shrink-0 cursor-grab active:cursor-grabbing w-3 h-4 border-l-4 border-r-4 border-dotted"
					{...listeners}
				></button>
				<Checkbox
					isChecked={isComplete}
					onChange={() => toggleComplete(id)}
				/>
				<div className="grow">
					{isEdit ? (
						<FormEditTodo
							title={title}
							deadline={deadline}
							onSubmit={submitForm}
							handleChangeDeadline={setDeadline}
							handleChangeTitle={e => setTitle(e.target.value)}
						/>
					) : (
						<TitleTodo
							title={title}
							classModify={isComplete ? 'line-through' : ''}
						/>
					)}
					<div>
						<CreatedAtBlock date={formatDate(createdAt)} />
						{deadline && !isEdit && (
							<DeadlineBlock
								date={formatDate(deadline)}
								classModify={getColorDeadlineElement(deadline, isComplete)}
							/>
						)}
					</div>
				</div>
				<div className="flex shrink-0 items-center gap-2 not-no-hover:opacity-0 transition-opacity duration-300 group-hover:opacity-100">
					<ButtonEditTodo onClick={() => setIsEdit(true)} />
					<ButtonDeleteTodo onClick={() => removeTodo(id)} />
				</div>
			</div>
		</article>
	)
}

export default TodoItem
