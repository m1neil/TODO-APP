import { useCallback, useMemo, useState } from 'react'
import FilterTodos from './TasksManager/FilterTodos'
import FormAddTodo from './TasksManager/FormAddTodo/FormAddTodo'
import TodoList from './TasksManager/TodoList'
import ButtonDeleteCompleted from './TasksManager/ButtonDeleteCompleted'

const MainContent = ({
	todos,
	isHasCompletedTodos,
	addTodo,
	toggleCompleteTodo,
	handleTodoUpdate,
	setIdTodoForRemove,
	setIsRemoveCompletedTodos,
	changeOrderTodos,
}) => {
	const [filter, setFilter] = useState('all')

	const filteredTodos = useMemo(
		() =>
			filter === 'all'
				? todos
				: todos.filter(todo => {
						if (filter === 'completed') return todo.isComplete
						else if (filter === 'active') return !todo.isComplete
						else return false
					}),
		[todos, filter],
	)

	const handleFilter = useCallback(newFilter => {
		setFilter(newFilter)
	}, [])

	return (
		<main className="page">
			<section className="py-13">
				<div className="container">
					<h1 className="text-center text-4xl font-bold capitalize mb-6">
						<span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90%">
							My todo app
						</span>
					</h1>
					<div className="max-w-125 mx-auto">
						<FormAddTodo addTodo={addTodo} />
						<FilterTodos
							filter={filter}
							handleFilter={handleFilter}
						/>
						<TodoList
							todos={filteredTodos}
							toggleComplete={toggleCompleteTodo}
							handleTodoUpdate={handleTodoUpdate}
							removeTodo={setIdTodoForRemove}
							changeOrderTodos={changeOrderTodos}
						/>
						<ButtonDeleteCompleted
							isShow={isHasCompletedTodos}
							onClick={() => setIsRemoveCompletedTodos(true)}
						/>
					</div>
				</div>
			</section>
		</main>
	)
}

export default MainContent
