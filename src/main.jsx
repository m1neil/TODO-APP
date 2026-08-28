import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/App'
import './index.css'

const root =
	document.querySelector('#root') ?? document.querySelector('.wrapper')

createRoot(root).render(
	<StrictMode>
		<App />
	</StrictMode>,
)
