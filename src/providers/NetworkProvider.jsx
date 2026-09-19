import { NETWORK_STATUS_KEY } from '@/constans/todo'
import NetworkContext from '@/contexts/NetworkContext'
import useTodosManager from '@/hooks/useTodosManager'
import { useEffect, useRef, useState } from 'react'

const NetworkProvider = ({ children }) => {
	const [networkStatus, setNetworkStatus] = useState({
		isOnline: navigator.onLine,
		message: '',
		isShowNotification: false,
	})
	const hideNotificationTimeout = useRef(null)

	const showNotification = (isOnline, message) => {
		setNetworkStatus({ isOnline, message, isShowNotification: true })
		hideNotificationTimeout.current = setTimeout(() => {
			setNetworkStatus(prevStatus => ({
				...prevStatus,
				isShowNotification: false,
			}))
		}, 3000)
	}

	useEffect(() => {
		const handleOnline = () => {
			showNotification(true, 'Connection restored!')
		}

		const handleOffline = () => {
			showNotification(false, 'Connection lost!')
			localStorage.setItem(NETWORK_STATUS_KEY, 'offline')
		}

		window.addEventListener('online', handleOnline)
		window.addEventListener('offline', handleOffline)

		return () => {
			window.removeEventListener('online', handleOnline)
			window.removeEventListener('offline', handleOffline)
			clearTimeout(hideNotificationTimeout.current)
		}
	}, [])

	return <NetworkContext value={networkStatus}>{children}</NetworkContext>
}

export default NetworkProvider
