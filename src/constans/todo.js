export const KEY_TASKS = 'tasks'
export const NETWORK_STATUS_KEY = 'status-network'

export const API_BASE_URL = 'https://6a8f402ca12b7de8cc0f63d6.mockapi.io/api/v1'

export const apiRouts = {
	get: `todo`,
	post: `todo`,
	update: id => `todo/${id}`,
	remove: id => `todo/${id}`,
}
