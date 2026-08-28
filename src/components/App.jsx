import FormAddTask from './TasksManager/FormAddTask'
import Header from './Header'
import { useToggleTheme } from './ToggleTheme'
import useTasksManager from './TasksManager/useTasksManager'
import ListTasks from './TasksManager/ListTasks'
import ModalConfirm from './ModalConfirm'
import { useMemo, useState } from 'react'

function App() {
	const { theme, toggleTheme } = useToggleTheme()
	const {
		tasks,
		addTask,
		removeTask,
		removeAllCompleteTasks,
		toggleCompleteTask,
		handleTitleTask,
	} = useTasksManager()
	const [taskIdRemoving, setTaskIdRemoving] = useState(null)
	const [isOpenModalClearCompleteTasks, setIsOpenModalClearCompleteTasks] =
		useState(false)

	const isHasCompletedTasks = useMemo(
		() => tasks.some(task => task.isComplete),
		[tasks],
	)

	return (
		<>
			<div
				className="min-h-full h-full grow"
				data-theme={theme}
			>
				<Header toggleTheme={toggleTheme} />
				<main className="page">
					<section className="py-9">
						<div className="container">
							<h1 className="text-center text-4xl font-bold capitalize mb-6">
								<span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90%">
									My todo app
								</span>
							</h1>
							<div className="max-w-125 mx-auto">
								<FormAddTask addTask={addTask} />
								<ListTasks
									tasks={tasks}
									toggleComplete={toggleCompleteTask}
									handleTitleTask={handleTitleTask}
									removeTask={setTaskIdRemoving}
								/>
								{isHasCompletedTasks && (
									<button
										type="button"
										onClick={() => setIsOpenModalClearCompleteTasks(true)}
										className="inline-flex min-h-10 items-center justify-center rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/35"
									>
										Delete all completed tasks
									</button>
								)}
							</div>
						</div>
					</section>
				</main>
			</div>
			{taskIdRemoving !== null && (
				<ModalConfirm
					onCancel={() => setTaskIdRemoving(null)}
					onConfirm={() => {
						setTaskIdRemoving(null)
						removeTask(taskIdRemoving)
					}}
					message="Are you sure that you want to delete this task?"
				/>
			)}
			{isOpenModalClearCompleteTasks && (
				<ModalConfirm
					onCancel={() => setIsOpenModalClearCompleteTasks(false)}
					onConfirm={() => {
						setIsOpenModalClearCompleteTasks(false)
						removeAllCompleteTasks()
					}}
					message={`Are you sure that you want to delete all completed task (${tasks.filter(task => task.isComplete).length})?`}
				/>
			)}
		</>
	)
}

export default App
