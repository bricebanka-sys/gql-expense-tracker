const TransactionFormSkeleton = () => {
	return (
		<div className='w-full min-h-[calc(100vh-14rem)] flex items-center justify-center py-8 sm:py-12 px-2 sm:px-4'>
			<div className='relative z-50 w-full max-w-2xl rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 p-6 sm:p-8 overflow-hidden'>
				{/* Ligne lumineuse supérieure rappelant le Header et TransactionPage */}
				<div className='absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/60 to-cyan-400/60 animate-pulse' />

				<h3 className='h-8 sm:h-9 w-2/3 max-w-xs mx-auto rounded-lg bg-gray-800/80 animate-pulse' />

				<ul className='mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
					<li className='w-full h-11 sm:h-12 rounded-lg bg-gray-900/80 border border-gray-800 animate-pulse' />
					<li className='w-full h-11 sm:h-12 rounded-lg bg-gray-900/80 border border-gray-800 animate-pulse' />
					<li className='w-full sm:col-span-2 md:col-span-1 h-11 sm:h-12 rounded-lg bg-gray-900/80 border border-gray-800 animate-pulse' />
				</ul>

				<ul className='mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<li className='w-full h-11 sm:h-12 rounded-lg bg-gray-900/80 border border-gray-800 animate-pulse' />
					<li className='w-full h-11 sm:h-12 rounded-lg bg-gray-900/80 border border-gray-800 animate-pulse' />
				</ul>

				<ul className='mt-6'>
					<li className='w-full h-11 sm:h-12 rounded-lg bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 border border-teal-500/20 animate-pulse' />
				</ul>
			</div>
		</div>
	);
};

export default TransactionFormSkeleton;