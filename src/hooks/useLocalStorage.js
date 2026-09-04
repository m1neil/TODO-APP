import { useEffect, useRef } from 'react'

const useLocalStorage = (key, listenableItem) => {
	const isSynchronizeRef = useRef(false)

	const enableSynchronization = () => {
		isSynchronizeRef.current = true
	}

	const getLocalStorageData = () => {
		return JSON.parse(localStorage.getItem(key))
	}

	useEffect(() => {
		if (!isSynchronizeRef.current) return
		localStorage.setItem(key, JSON.stringify(listenableItem))
		isSynchronizeRef.current = false
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listenableItem])

	return { enableSynchronization, getLocalStorageData }
}

export default useLocalStorage
