const TitleTodo = ({ title, classModify }) => {
	return (
		<div
			className={`bg-transparent border-0  min-h-3 rounded-[5px] leading-normal disabled:outline-transparent ${classModify}`}
		>
			{title}
		</div>
	)
}

export default TitleTodo
