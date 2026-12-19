const RadioButton = ({ id, label, onChange, value, checked }) => {
	return (
		<div className='inline-flex items-center'>
			<label
				className='relative flex items-center p-2.5 sm:p-3 rounded-full cursor-pointer'
				htmlFor={id}
			>
				<input
					name='type'
					type='radio'
					className="before:content-[''] peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-gray-600 bg-gray-900/70 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-10 before:w-10 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-teal-400 before:opacity-0 before:transition-opacity checked:border-teal-400 checked:before:bg-teal-400 hover:border-teal-400/70 hover:before:opacity-15 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
					id={id}
					value={value}
					onChange={onChange}
					checked={checked}
				/>
				<span className='absolute text-teal-400 transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						className='h-3 w-3'
						viewBox='0 0 16 16'
						fill='currentColor'
					>
						<circle data-name='ellipse' cx='8' cy='8' r='8'></circle>
					</svg>
				</span>
			</label>
			<label
				className='mt-px text-xs sm:text-sm font-medium text-gray-300 cursor-pointer select-none hover:text-white transition-colors'
				htmlFor={id}
			>
				{label}
			</label>
		</div>
	);
};

export default RadioButton;