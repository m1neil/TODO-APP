const Checkbox = ({ isChecked, onChange }) => {
	return (
		<label className="checkbox shrink-0">
			<input
				onChange={onChange}
				type="checkbox"
				checked={isChecked}
			/>
		</label>
	)
}

export default Checkbox
