import { FaLocationDot } from "react-icons/fa6";
import { BsCardText } from "react-icons/bs";
import { MdOutlinePayments } from "react-icons/md";
import { FaSackDollar } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { HiPencilAlt } from "react-icons/hi";
import { Link } from "react-router-dom";

const categoryColorMap = {
	saving: "from-emerald-600/90 to-teal-500/80 border-emerald-400/30 shadow-emerald-950/30",
	expense: "from-rose-600/90 to-pink-600/80 border-rose-400/30 shadow-rose-950/30",
	investment: "from-cyan-600/90 to-blue-600/80 border-cyan-400/30 shadow-cyan-950/30",
	// Add more categories and corresponding color classes as needed
};

const Card = ({ cardType }) => {
	const cardClass = categoryColorMap[cardType];

	return (
		<div
			className={`rounded-2xl p-4 sm:p-5 bg-gradient-to-br border backdrop-blur-md shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 ${cardClass}`}
		>
			<div className='flex flex-col gap-3'>
				<div className='flex flex-row items-center justify-between gap-2 pb-2 border-b border-white/15'>
					<h2 className='text-base sm:text-lg font-bold text-white tracking-wide'>Saving</h2>
					<div className='flex items-center gap-3 text-white/90'>
						<FaTrash className='cursor-pointer hover:text-white hover:scale-110 transition-all' />
						<Link to={`/transaction/123`}>
							<HiPencilAlt
								className='cursor-pointer hover:text-white hover:scale-110 transition-all'
								size={20}
							/>
						</Link>
					</div>
				</div>

				<p className='text-sm sm:text-base text-white/95 flex items-center gap-2'>
					<BsCardText className='shrink-0 text-white/80' />
					<span className='truncate'>Description: Salary</span>
				</p>
				<p className='text-sm sm:text-base text-white/95 flex items-center gap-2'>
					<MdOutlinePayments className='shrink-0 text-white/80' />
					<span>Payment Type: Cash</span>
				</p>
				<p className='text-sm sm:text-base text-white/95 flex items-center gap-2 font-medium'>
					<FaSackDollar className='shrink-0 text-white/80' />
					<span>Amount: 150€</span>
				</p>
				<p className='text-sm sm:text-base text-white/95 flex items-center gap-2'>
					<FaLocationDot className='shrink-0 text-white/80' />
					<span className='truncate'>Location: New York</span>
				</p>

				<div className='flex justify-between items-center pt-2 mt-1 border-t border-white/15'>
					<p className='text-xs font-semibold text-white/90 bg-black/25 px-2.5 py-1 rounded-full'>
						21 Sep, 2001
					</p>
					<img
						src={"https://tecdn.b-cdn.net/img/new/avatars/2.webp"}
						className='h-8 w-8 sm:h-9 sm:w-9 border-2 border-white/40 rounded-full object-cover'
						alt='Avatar'
					/>
				</div>
			</div>
		</div>
	);
};

export default Card;