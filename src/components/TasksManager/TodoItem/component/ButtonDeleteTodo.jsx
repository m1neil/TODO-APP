const ButtonDeleteTodo = ({ onClick }) => {
	return (
		<button
			onClick={onClick}
			type="button"
			aria-label="Delete task"
			className="--icon-trash flex size-9 text-danger items-center justify-center rounded-lg transition-colors duration-200 hover:bg-danger hover:text-white"
		></button>
	)
}

export default ButtonDeleteTodo
