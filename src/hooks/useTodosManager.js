import { v4 as uuidv4 } from 'uuid'
import { useEffect, useMemo, useRef, useState } from 'react'
import useFetch from './useFetch'
import {
	findTodoById,
	getIndexTodoById,
	getTodosFromLocalStorage,
	sortTodosByOrder,
} from '@/helpers/todoHelpers'
import { API_BASE_URL, apiRouts, KEY_TASKS } from '@/constans/todo'

const useTodosManager = () => {
	const isSynchronizeRef = useRef(false)
	const { isLoading, error, get, put, post, remove } = useFetch(API_BASE_URL)
	const [todos, setTodos] = useState(() => [])
	const [idTodoForRemove, setIdTodoForRemove] = useState(null)
	const [isRemoveCompletedTodos, setIsRemoveCompletedTodos] = useState(false)

	const isHasCompletedTodos = useMemo(
		() => todos.some(todo => todo.isComplete),
		[todos],
	)

	const enableSynchronization = () => {
		isSynchronizeRef.current = true
	}

	useEffect(() => {
		const getTasks = async () => {
			setTodos(sortTodosByOrder(getTodosFromLocalStorage(KEY_TASKS)))

			try {
				setTodos(sortTodosByOrder(await get(apiRouts.get)))
				enableSynchronization()
			} catch (error) {
				console.error('Error receiving data:', error)
			}
		}
		getTasks()
	}, [get])

	useEffect(() => {
		if (!isSynchronizeRef.current) return
		localStorage.setItem(KEY_TASKS, JSON.stringify(todos))
		isSynchronizeRef.current = false
	}, [todos])

	const toggleCompleteTodo = id => {
		const todoForUpdate = findTodoById(id, todos)
		if (!todoForUpdate) return

		const todoModify = {
			...todoForUpdate,
			isComplete: !todoForUpdate.isComplete,
		}

		updateTodos(todoModify)

		try {
			put(apiRouts.update(id), todoModify)
		} catch (error) {
			setTodos(todos)
			enableSynchronization()
			console.error('Task update error:', error)
		}
	}

	const handleTodoUpdate = (id, newTitle, deadline) => {
		const todoForUpdate = findTodoById(id, todos)
		if (!todoForUpdate) return

		const todoModify = {
			...todoForUpdate,
			title: newTitle,
			deadline: deadline ?? null,
		}

		updateTodos(todoModify)

		try {
			put(apiRouts.update(id), todoModify)
		} catch (error) {
			setTodos(todos)
			enableSynchronization()
			console.log('Task update error:', error)
		}
	}

	const addTodo = async newTask => {
		const todoTemp = {
			id: `temp_${uuidv4()}`,
			order: todos.length + 1,
			createdAt: new Date().toISOString(),
			...newTask,
		}

		setTodos(prevTasks => [...prevTasks, todoTemp])

		try {
			const serverTodo = await post(apiRouts.post, todoTemp)
			setTodos(prevTodos =>
				prevTodos.map(todo => (todo.id === todoTemp.id ? serverTodo : todo)),
			)
			enableSynchronization()
		} catch (error) {
			setTodos(todos)
			console.error('Error adding task:', error)
		}
	}

	const removeTodo = id => {
		setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
		enableSynchronization()
		try {
			remove(apiRouts.remove(id))
		} catch (error) {
			setTodos(todos)
			enableSynchronization()
			console.error('Error deleting task:', error)
		}
	}

	const removeAllCompleteTodos = async () => {
		setTodos(prevTodos => prevTodos.filter(todo => !todo.isComplete))
		enableSynchronization()

		const idsTodoComplete = todos
			.filter(todo => todo.isComplete)
			.map(todo => todo.id)

		const todosFieldSend = []

		for (const id of idsTodoComplete) {
			try {
				await remove(apiRouts.remove(id))
			} catch (error) {
				todosFieldSend.push(id)
				console.error('Error deleting a completed task!', error)
			}
		}

		if (!todosFieldSend.length) return

		setTodos(
			todos.filter(
				todo => !todo.isComplete || todosFieldSend.includes(todo.id),
			),
		)
		enableSynchronization()
	}

	const updateTodos = newTodo => {
		setTodos(prevTodos =>
			prevTodos.map(todo => (todo.id === newTodo.id ? newTodo : todo)),
		)
		enableSynchronization()
	}

	const changeOrderTodos = async (overId, activeId) => {
		const overIndex = getIndexTodoById(overId, todos)
		const activeIndex = getIndexTodoById(activeId, todos)

		if (overIndex === -1 || activeIndex === -1 || overIndex === activeIndex) {
			return
		}

		const copyTodos = [...todos]
		const [movedTodo] = copyTodos.splice(activeIndex, 1)
		copyTodos.splice(overIndex, 0, movedTodo)

		const updateOrderTodos = copyTodos.map((todo, index) => ({
			...todo,
			order: index + 1,
		}))

		setTodos(updateOrderTodos)
		enableSynchronization()

		try {
			for (const todo of updateOrderTodos) {
				await put(apiRouts.update(todo.id), { order: todo.order })
			}
		} catch (error) {
			setTodos(todos)
			enableSynchronization()
			console.error('Order update error:', error)
		}
	}

	return {
		todos,
		idTodoForRemove,
		isRemoveCompletedTodos,
		isHasCompletedTodos,
		isLoading,
		error,
		addTodo,
		removeTodo,
		handleTodoUpdate,
		toggleCompleteTodo,
		removeAllCompleteTodos,
		setIdTodoForRemove,
		setIsRemoveCompletedTodos,
		changeOrderTodos,
	}
}

export default useTodosManager
