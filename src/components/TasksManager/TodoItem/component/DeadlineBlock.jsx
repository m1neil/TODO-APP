const DeadlineBlock = ({ date, classModify }) => {
	return (
		<div
			className={`transition-colors duration-300 text-[13px] ${classModify}`}
		>
			Deadline:{date}
		</div>
	)
}

export default DeadlineBlock
