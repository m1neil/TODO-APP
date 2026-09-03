import TodoItem from './TodoItem/TodoItem'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'

function TodoList({
	todos,
	removeTodo,
	toggleComplete,
	handleTodoUpdate,
	changeOrderTodos,
}) {
	if (!todos.length) {
		return (
			<div className="text-gray-400 text-center font-bold">
				Нет не одной задачи!
			</div>
		)
	}

	const handleDragOn = e => {
		console.log(e)
		const { over, active } = e
		if (!over || over?.id === active?.id) return
		changeOrderTodos(over.id, active.id)
	}

	const todosIds = todos.map(todo => todo.id)

	return (
		<div className="flex flex-col gap-y-3.5 not-last:mb-2">
			<DndContext
				collisionDetection={closestCenter}
				onDragEnd={handleDragOn}
			>
				<SortableContext
					items={todosIds}
					strategy={verticalListSortingStrategy}
				>
					{todos.map(todo => (
						<TodoItem
							key={todo.id}
							todo={todo}
							removeTodo={removeTodo}
							toggleComplete={toggleComplete}
							handleTodoUpdate={handleTodoUpdate}
						/>
					))}
				</SortableContext>
			</DndContext>
		</div>
	)
}

export default TodoList
