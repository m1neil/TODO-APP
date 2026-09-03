const ModalConfirm = ({ isOpen, onCancel, onConfirm, message }) => {
	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 px-4 py-6 backdrop-blur-sm">
			<div
				data-modal-content
				className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-text shadow-2xl shadow-slate-950/20"
			>
				<h3 className="text-xl font-bold tracking-tight">
					Deletion confirmation
				</h3>
				<div className="mt-3 text-sm leading-6 text-text-secondary">
					{message}
				</div>
				<div className="mt-7 flex justify-end gap-3">
					<button
						data-btn-cancel
						type="button"
						onClick={onCancel}
						className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-text-secondary transition-colors duration-200 hover:border-primary/40 hover:bg-surface-hover hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
					>
						Cancel
					</button>
					<button
						data-btn-delete
						type="button"
						onClick={onConfirm}
						className="inline-flex min-h-10 items-center justify-center rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/35"
					>
						Delete
					</button>
				</div>
			</div>
		</div>
	)
}

export default ModalConfirm
