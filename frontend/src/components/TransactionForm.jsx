import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";
import { CREATE_TRANSACTION } from "../graphql/mutations/transaction.mutation";


const TransactionForm = () => {

	const [createTransaction, { loading }] = useMutation(CREATE_TRANSACTION, {
		refetchQueries: ["GetTransactions", "GetTransactionStatistics"],
	});

	const handleSubmit = async (e) => {
		e.preventDefault();

		const form = e.target;
		const formData = new FormData(form);

		const transactionData = {
			description: formData.get("description"),
			paymentType: formData.get("paymentType"),
			category: formData.get("category"),
			amount: parseFloat(formData.get("amount")),
			location: formData.get("location"),
			date: formData.get("date"),
		};

		try {
			await createTransaction({ variables: { input: transactionData } });
			form.reset();
			toast.success("Transaction created successfully");
		} catch (error) {
			toast.error(error.message);
		}
	};

	return (
		<div className='relative w-full max-w-lg rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 p-5 sm:p-8 overflow-hidden'>
			{/* Ligne lumineuse supérieure rappelant le Header et HomePage */}
			<div className='absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400' />

			<form className='w-full flex flex-col gap-5' onSubmit={handleSubmit}>
				{/* TRANSACTION */}
				<div className='w-full'>
					<label
						className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
						htmlFor='description'
					>
						Transaction
					</label>
					<input
						className='appearance-none block w-full bg-gray-900/70 text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
						id='description'
						name='description'
						type='text'
						required
						placeholder='Rent, Groceries, Salary, etc.'
					/>
				</div>

				{/* PAYMENT TYPE, CATEGORY & AMOUNT */}
				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
					{/* PAYMENT TYPE */}
					<div className='w-full'>
						<label
							className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
							htmlFor='paymentType'
						>
							Payment Type
						</label>
						<div className='relative'>
							<select
								className='block appearance-none w-full bg-gray-900/70 border border-gray-700 text-white py-3 px-4 pr-8 rounded-lg text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
								id='paymentType'
								name='paymentType'
							>
								<option value={"card"} className='bg-gray-900 text-white'>
									Card
								</option>
								<option value={"cash"} className='bg-gray-900 text-white'>
									Cash
								</option>
							</select>
							<div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-teal-400'>
								<svg
									className='fill-current h-4 w-4'
									xmlns='http://www.w3.org/2000/svg'
									viewBox='0 0 20 20'
								>
									<path d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z' />
								</svg>
							</div>
						</div>
					</div>

					{/* CATEGORY */}
					<div className='w-full'>
						<label
							className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
							htmlFor='category'
						>
							Category
						</label>
						<div className='relative'>
							<select
								className='block appearance-none w-full bg-gray-900/70 border border-gray-700 text-white py-3 px-4 pr-8 rounded-lg text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
								id='category'
								name='category'
							>
								<option value={"saving"} className='bg-gray-900 text-white'>
									Saving
								</option>
								<option value={"expense"} className='bg-gray-900 text-white'>
									Expense
								</option>
								<option value={"investment"} className='bg-gray-900 text-white'>
									Investment
								</option>
							</select>
							<div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-teal-400'>
								<svg
									className='fill-current h-4 w-4'
									xmlns='http://www.w3.org/2000/svg'
									viewBox='0 0 20 20'
								>
									<path d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z' />
								</svg>
							</div>
						</div>
					</div>

					{/* AMOUNT */}
					<div className='w-full sm:col-span-2 md:col-span-1'>
						<label
							className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
							htmlFor='amount'
						>
							Amount(€)
						</label>
						<input
							className='appearance-none block w-full bg-gray-900/70 text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
							id='amount'
							name='amount'
							type='number'
							placeholder='150'
						/>
					</div>
				</div>

				{/* LOCATION & DATE */}
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					{/* LOCATION */}
					<div className='w-full'>
						<label
							className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
							htmlFor='location'
						>
							Location
						</label>
						<input
							className='appearance-none block w-full bg-gray-900/70 text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200'
							id='location'
							name='location'
							type='text'
							placeholder='Wuppertal'
						/>
					</div>

					{/* DATE */}
					<div className='w-full'>
						<label
							className='block uppercase tracking-wide text-gray-300 text-xs font-bold mb-2'
							htmlFor='date'
						>
							Date
						</label>
						<input
							type='date'
							name='date'
							id='date'
							className='appearance-none block w-full bg-gray-900/70 text-white border border-gray-700 rounded-lg py-[11px] px-4 text-sm sm:text-base leading-tight focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-500/30 transition-all duration-200 [color-scheme:dark]'
							placeholder='Select date'
						/>
					</div>
				</div>

				{/* SUBMIT BUTTON */}
				<div className='pt-2'>
					<button
						className='w-full py-3 px-4 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed'
						type='submit'
						disabled={loading}
					>
						{loading ? "Loading..." : "Add Transaction"}
					</button>
				</div>
			</form>
		</div>
	);
};

export default TransactionForm;