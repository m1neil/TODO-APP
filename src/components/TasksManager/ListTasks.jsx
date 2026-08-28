import ItemTask from './ItemTask'

function ListTasks({ tasks, removeTask, toggleComplete, handleTitleTask }) {
	return (
		<>
			{!!tasks.length && (
				<div className="flex flex-col gap-y-3.5 not-last:mb-2">
					{tasks.map(task => (
						<ItemTask
							key={task.id}
							task={task}
							removeTask={removeTask}
							toggleComplete={toggleComplete}
							handleTitleTask={handleTitleTask}
						/>
					))}
				</div>
			)}
			{!tasks.length && (
				<div className="text-gray-400 text-center font-bold">
					Нет не одной задачи!
				</div>
			)}
		</>
	)
}

export default ListTasks
