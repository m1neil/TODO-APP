import { v4 as uuidv4 } from 'uuid'
import { useEffect, useRef, useState } from 'react'
import useFetch from '@/hooks/useFetch'

const KEY_TASKS = 'tasks'
const API_BASE_URL = 'https://6a8f402ca12b7de8cc0f63d6.mockapi.io/api/v1'

const useTasksManager = () => {
	const isSynchronizeRef = useRef(false)
	const { isLoading, error, get, put, post, remove } = useFetch(API_BASE_URL)
	const [tasks, setTasks] = useState(() => [])

	const enableSynchronization = () => {
		isSynchronizeRef.current = true
	}

	useEffect(() => {
		const getTasks = async () => {
			const localStorageTasks =
				JSON.parse(localStorage.getItem(KEY_TASKS)) ?? []
			setTasks(localStorageTasks)

			get('todo').then(todos => {
				setTasks(todos)
				enableSynchronization()
			})
		}
		getTasks()
	}, [])

	useEffect(() => {
		if (!isSynchronizeRef.current) return
		localStorage.setItem(KEY_TASKS, JSON.stringify(tasks))
		isSynchronizeRef.current = false
	}, [tasks])

	const findTask = id => {
		return tasks.find(task => task.id === id)
	}

	const toggleCompleteTask = id => {
		const prevStateTasks = tasks
		const taskForUpdate = findTask(id)
		if (!taskForUpdate) return

		const modifyTask = {
			...taskForUpdate,
			isComplete: !taskForUpdate.isComplete,
		}

		updateTask(modifyTask)

		put(`todo/${id}`, modifyTask).catch(() => {
			setTasks(prevStateTasks)
			enableSynchronization()
		})
	}

	const handleTitleTask = (id, newTitle) => {
		const prevStateTasks = tasks

		const taskForUpdate = findTask(id)
		if (!taskForUpdate) return

		const modifyTask = { ...taskForUpdate, title: newTitle }
		updateTask(modifyTask)

		put(`todo/${id}`, modifyTask).catch(() => {
			setTasks(prevStateTasks)
			enableSynchronization()
		})
	}

	const addTask = newTask => {
		const prevStateTasks = tasks

		const optimisticNewTask = {
			id: `temp_${uuidv4()}`,
			order: tasks.length + 1,
			createdAt: new Date().toISOString(),
			...newTask,
		}

		setTasks(prevTasks => [...prevTasks, optimisticNewTask])

		post('todo', optimisticNewTask)
			.then(serverTask => {
				setTasks(prevTasks =>
					prevTasks.map(task =>
						task.id === optimisticNewTask.id ? serverTask : task,
					),
				)
				enableSynchronization()
			})
			.catch(() => {
				setTasks(prevStateTasks)
			})
	}

	const removeTask = id => {
		const previousTasks = tasks
		setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
		enableSynchronization()
		remove(`todo/${id}`).catch(() => {
			setTasks(previousTasks)
			enableSynchronization()
		})
	}

	const removeAllCompleteTasks = async () => {
		const previousTasks = tasks

		setTasks(prevTasks => prevTasks.filter(task => !task.isComplete))
		enableSynchronization()

		const idTasksRemoving = tasks
			.filter(task => task.isComplete)
			.map(task => task.id)

		const tasksThatCouldNotDeleted = []

		for (const id of idTasksRemoving) {
			try {
				await remove(`todo/${id}`)
			} catch (e) {
				tasksThatCouldNotDeleted.push(id)
			}
		}

		if (!tasksThatCouldNotDeleted.length) return
		setTasks(
			previousTasks.filter(
				task => !task.isComplete || tasksThatCouldNotDeleted.includes(task.id),
			),
		)
		enableSynchronization()
	}

	const updateTask = updateTask => {
		setTasks(prevTasks =>
			prevTasks.map(task => (task.id === updateTask.id ? updateTask : task)),
		)
		enableSynchronization()
	}

	return {
		tasks,
		addTask,
		removeTask,
		handleTitleTask,
		toggleCompleteTask,
		removeAllCompleteTasks,
	}
}

export default useTasksManager
