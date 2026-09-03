import Header from './Header'
import useTodosManager from '../hooks/useTodosManager'
import ModalConfirm from './ModalConfirm'
import { useToggleTheme } from './ToggleTheme'
import MainContent from './MainContent'

function App() {
	const { theme, toggleTheme } = useToggleTheme()
	const {
		todos,
		isRemoveCompletedTodos,
		idTodoForRemove,
		isHasCompletedTodos,
		addTodo,
		removeTodo,
		removeAllCompleteTodos,
		toggleCompleteTodo,
		handleTodoUpdate,
		setIdTodoForRemove,
		setIsRemoveCompletedTodos,
		changeOrderTodos,
	} = useTodosManager()

	return (
		<>
			<div
				className="min-h-full h-full grow"
				data-theme={theme}
			>
				<Header toggleTheme={toggleTheme} />
				<MainContent
					todos={todos}
					isHasCompletedTodos={isHasCompletedTodos}
					addTodo={addTodo}
					toggleCompleteTodo={toggleCompleteTodo}
					handleTodoUpdate={handleTodoUpdate}
					setIsRemoveCompletedTodos={setIsRemoveCompletedTodos}
					setIdTodoForRemove={setIdTodoForRemove}
					changeOrderTodos={changeOrderTodos}
				/>
			</div>
			<ModalConfirm
				isOpen={idTodoForRemove !== null}
				onCancel={() => setIdTodoForRemove(null)}
				onConfirm={() => {
					setIdTodoForRemove(null)
					removeTodo(idTodoForRemove)
				}}
				message="Are you sure that you want to delete this task?"
			/>
			<ModalConfirm
				isOpen={isRemoveCompletedTodos}
				onCancel={() => setIsRemoveCompletedTodos(false)}
				onConfirm={() => {
					setIsRemoveCompletedTodos(false)
					removeAllCompleteTodos()
				}}
				message={`Are you sure that you want to delete all completed task (${todos.filter(todo => todo.isComplete).length})?`}
			/>
		</>
	)
}

export default App
