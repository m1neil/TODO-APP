const ButtonEditTodo = ({ onClick }) => {
	return (
		<button
			onClick={onClick}
			type="button"
			aria-label="Edit task"
			className="--icon-edit flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors duration-200 hover:bg-primary hover:text-white"
		></button>
	)
}

export default ButtonEditTodo
