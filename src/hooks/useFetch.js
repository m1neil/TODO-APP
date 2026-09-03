import { useCallback, useMemo, useState } from 'react'

const useFetch = (
	baseUrl,
	headers = { 'Content-Type': 'application/json' },
) => {
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState(false)

	const textError = useMemo(
		() => ({
			get: 'get',
			post: 'send',
			put: 'update',
		}),
		[],
	)

	const request = useCallback(
		async (method, endpoint, body) => {
			setIsLoading(true)
			setError('')
			try {
				const requestOption = { method, headers }
				if (body) requestOption.body = JSON.stringify(body)

				const response = await fetch(`${baseUrl}/${endpoint}`, requestOption)
				if (!response.ok) {
					throw new Error(
						`Failed ${textError[method]} data behind this url: ${response.url} status: ${response.status}`,
					)
				}
				return await response.json()
			} catch (error) {
				setError(error.message)
				throw error
			} finally {
				setIsLoading(false)
			}
		},
		[baseUrl, headers, textError],
	)

	const get = useCallback(async endpoint => request('GET', endpoint), [request])

	const remove = useCallback(
		async endpoint => request('DELETE', endpoint),
		[request],
	)

	const post = useCallback(
		async (endpoint, body) => request('POST', endpoint, body),
		[request],
	)

	const put = useCallback(
		async (endpoint, body) => request('PUT', endpoint, body),
		[request],
	)

	const patch = useCallback(
		async (endpoint, body) => request('PATCH', endpoint, body),
		[request],
	)

	return { isLoading, error, get, post, put, patch, remove }
}

export default useFetch
