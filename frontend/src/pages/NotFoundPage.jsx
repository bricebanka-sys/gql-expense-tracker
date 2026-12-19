const NotFound = () => {
	return (
		<section className='w-full min-h-[calc(100vh-14rem)] flex items-center justify-center py-8 sm:py-12 px-2 sm:px-4'>
			<div className='relative z-50 w-full max-w-3xl rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 p-6 sm:p-10 text-white overflow-hidden'>
				{/* Ligne lumineuse supérieure rappelant le Header */}
				<div className='absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400' />

				<div className='flex flex-col items-center text-center'>
					<div className='w-full max-w-sm sm:max-w-md md:max-w-lg mb-6'>
						<img
							src='/404.svg'
							alt='404'
							className='w-full h-auto object-contain mx-auto'
						/>
					</div>

					<p className='text-sm sm:text-base font-medium text-teal-400 px-2 mb-6 sm:mb-8'>
						The stuff you were looking for {"doesn't"} exist
					</p>

					<a
						href='/'
						className='inline-flex items-center justify-center w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200'
					>
						Take me home
					</a>
				</div>
			</div>
		</section>
	);
};

export default NotFound;