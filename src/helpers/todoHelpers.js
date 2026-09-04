import { v4 as uuidv4 } from 'uuid'

export const sortTodosByOrder = todos => {
	return todos.toSorted((a, b) => a.order - b.order)
}

export const findTodoById = (id, todos) => {
	return todos.find(todo => todo.id === id)
}

export const getIndexTodoById = (idTodo, todos) => {
	return todos.findIndex(todo => todo.id === idTodo)
}

export const getColorDeadlineElement = (deadline, isComplete) => {
	let colorDeadlineElement
	if (isComplete) colorDeadlineElement = 'text-gray-500'
	else if (new Date() > new Date(deadline))
		colorDeadlineElement = 'text-red-500'
	else colorDeadlineElement = 'text-black dark:text-white'
	return colorDeadlineElement
}

export const createNewTodo = (dataTodo, order) => ({
	id: `temp_${uuidv4()}`,
	order,
	createdAt: new Date().toISOString(),
	...dataTodo,
})

export const updateTodo = (updatingTodo, title, deadline) => {
	return { ...updatingTodo, title, deadline }
}

export const reorderTodos = (
	todos,
	indexMovingElement,
	indexNewPlaceElement,
) => {
	const updateOrderTodo = [...todos]
	const [movedTodo] = updateOrderTodo.splice(indexMovingElement, 1)
	updateOrderTodo.splice(indexNewPlaceElement, 0, movedTodo)
	return updateOrderTodo.map((todo, index) => ({ ...todo, order: index + 1 }))
}
