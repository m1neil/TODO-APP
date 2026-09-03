export const sortTodosByOrder = todos => {
	return todos.toSorted((a, b) => a.order - b.order)
}

export const getTodosFromLocalStorage = key => {
	const data = JSON.parse(localStorage.getItem(key))
	return data ?? []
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
