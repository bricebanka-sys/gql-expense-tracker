const InputField = ({ label, id, name, type = "text", onChange, value }) => {
	return (
		<div className='w-full'>
			<label
				htmlFor={id}
				className='block text-xs sm:text-sm font-medium text-gray-300 mb-1.5'
			>
				{label}
			</label>
			<input
				className='w-full px-3.5 py-2.5 text-sm sm:text-base rounded-lg border border-gray-700 bg-gray-900/70 text-white placeholder-gray-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
				id={id}
				type={type}
				name={name}
				value={value}
				onChange={onChange}
			/>
		</div>
	);
};

export default InputField;