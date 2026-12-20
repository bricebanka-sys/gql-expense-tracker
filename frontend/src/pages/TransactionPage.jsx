import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import { UPDATE_TRANSACTION } from "../graphql/mutations/transaction.mutation";
import { GET_TRANSACTION, GET_TRANSACTION_STATISTICS, GET_TRANSACTIONS } from "../graphql/queries/transaction.query.js";
import TransactionFormSkeleton from "../components/skeletons/TransactionFormSkeleton.jsx";


const TransactionPage = () => {

	const { id } = useParams();
	const navigate = useNavigate();

	const { loading, data } = useQuery(GET_TRANSACTION, {
    variables: { id: id },
  });

	const [updateTransaction, { loading: loadingUpdate }] = useMutation(
    UPDATE_TRANSACTION,
    {
      refetchQueries: [
				{ query: GET_TRANSACTION_STATISTICS },
				{ query: GET_TRANSACTIONS },
			],
    }
  );

	const [formData, setFormData] = useState({
		description: "",
		paymentType: "",
		category: "",
		amount: "",
		location: "",
		date: "",
	});

	useEffect(() => {
    if (data?.transaction) {
      setFormData({
        description: data.transaction.description,
        paymentType: data.transaction.paymentType,
        category: data.transaction.category,
        amount: data.transaction.amount,
        location: data.transaction.location,
        date: new Date(+data.transaction.date).toISOString().substr(0, 10),
      });
    }
  }, [data]);



	const handleSubmit = async (e) => {
    e.preventDefault();
    const amount = parseFloat(formData.amount); // Convertit la chaîne HTML en nombre

    try {
      await updateTransaction({
        variables: {
          input: {
            ...formData,
            amount,
            transactionId: id,
          },
        },
      });
      toast.success("Transaction updated successfully");
			navigate("/"); // Redirection automatique vers la HomePage
    } catch (error) {
      toast.error(error.message || "Failed to update transaction");
    }
  };

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevFormData) => ({
			...prevFormData,
			[name]: value,
		}));
	};

	if (loading) return <TransactionFormSkeleton />;

	return (
		<div className='w-full min-h-[calc(100vh-14rem)] flex flex-col items-center justify-center py-8 sm:py-12 px-2 sm:px-4'>
			<div className='relative z-50 w-full max-w-2xl rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 overflow-hidden'>
				{/* Ligne lumineuse supérieure rappelant le Header */}
				<div className='w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400' />

				<div className='w-full p-6 sm:p-8'>
					<h1 className='text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-center mb-6 sm:mb-8 bg-gradient-to-r from-white via-emerald-300 to-cyan-400 bg-clip-text text-transparent'>
						Update this transaction
					</h1>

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
								placeholder='Rent, Groceries, Salary, etc.'
								value={formData.description}
								onChange={handleInputChange}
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
										onChange={handleInputChange}
										defaultValue={formData.paymentType}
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
										onChange={handleInputChange}
										defaultValue={formData.category}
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
									value={formData.amount}
									onChange={handleInputChange}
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
									value={formData.location}
									onChange={handleInputChange}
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
									value={formData.date}
									onChange={handleInputChange}
								/>
							</div>
						</div>

						{/* SUBMIT BUTTON */}
						<div className='pt-2'>
							<button
								className='w-full py-3 px-4 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200'
								type='submit'
								disabled={loadingUpdate}
							>
								{loadingUpdate ? "Updating..." : "Update Transaction"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default TransactionPage;