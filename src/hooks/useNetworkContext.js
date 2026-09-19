import NetworkContext from '@/contexts/NetworkContext'
import { useContext } from 'react'

const useNetworkContext = () => {
	const networkStatus = useContext(NetworkContext)
	return networkStatus
}

export default useNetworkContext
