import Card from "./Card";

const Cards = () => {
	return (
		<div className='w-full px-2 sm:px-6 lg:px-10 min-h-[40vh]'>
			<p className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center my-8 sm:my-10 bg-gradient-to-r from-white via-emerald-300 to-cyan-400 text-transparent bg-clip-text'>
				History
			</p>
			<div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 justify-start mb-16 sm:mb-20'>
				<Card cardType={"saving"} />
				<Card cardType={"expense"} />
				<Card cardType={"investment"} />
				<Card cardType={"investment"} />
				<Card cardType={"saving"} />
				<Card cardType={"expense"} />
			</div>
		</div>
	);
};

export default Cards;