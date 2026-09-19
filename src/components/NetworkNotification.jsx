import useNetworkContext from '@/hooks/useNetworkContext'

const NetworkNotification = () => {
	const { isOnline, message, isShowNotification } = useNetworkContext()

	return (
		<div
			className={`fixed left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-sm transition-all duration-300 ${
				isShowNotification
					? 'top-10 opacity-100 visible'
					: '-top-full invisible opacity-0'
			} ${
				isOnline
					? 'border-success/30 bg-success/15 text-success'
					: 'border-danger/30 bg-danger/15 text-danger'
			}`}
			role="status"
		>
			{message}
		</div>
	)
}

export default NetworkNotification
