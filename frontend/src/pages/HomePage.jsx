import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import Cards from "../components/Cards";
import TransactionForm from "../components/TransactionForm";

import { MdLogout } from "react-icons/md";
import { useMutation, useQuery, useApolloClient } from "@apollo/client";
import toast from "react-hot-toast";
import { LOGOUT } from "../graphql/mutations/user.mutation";
import { GET_TRANSACTION_STATISTICS } from "../graphql/queries/transaction.query";
import { GET_AUTHENTICATED_USER } from "../graphql/queries/user.query";

ChartJS.register(ArcElement, Tooltip, Legend);

const HomePage = () => {
	const { data } = useQuery(GET_TRANSACTION_STATISTICS);
	const { data: authUserData } = useQuery(GET_AUTHENTICATED_USER);

	const client = useApolloClient(); //pour vider le cache proprement
	const [logout, { loading }] = useMutation(LOGOUT, {
		refetchQueries: ["GetAuthenticatedUser"],
	});

	const [chartData, setChartData] = useState({
		labels: [],
		datasets: [
			{
				label: "",
				data: [],
				backgroundColor: [],
				borderColor: [],
				borderWidth: 1,
				borderRadius: 30,
				spacing: 10,
				cutout: "72%",
			},
		],
	});

	useEffect(() => {
		if (data?.categoryStatistics) {
			const categories = data.categoryStatistics.map((stat) => stat.category);
			const totalAmounts = data.categoryStatistics.map((stat) => stat.totalAmount);

			const backgroundColors = [];
			const borderColors = [];

			categories.forEach((category) => {
				const normalizedCategory = category?.toLowerCase();
				if (normalizedCategory === "saving") {
					backgroundColors.push("rgba(52, 211, 153, 0.85)"); // émeraude (Saving)
					borderColors.push("rgba(52, 211, 153, 1)");
				} else if (normalizedCategory === "expense") {
					backgroundColors.push("rgba(244, 63, 94, 0.85)"); // rose corail sobre (Expense)
					borderColors.push("rgba(244, 63, 94, 1)");
				} else if (normalizedCategory === "investment") {
					backgroundColors.push("rgba(34, 211, 238, 0.85)"); // cyan (Investment)
					borderColors.push("rgba(34, 211, 238, 1)");
				}
			});

			setChartData((prev) => ({
				labels: categories.map(
					(cat) => cat[0].toUpperCase() + cat.slice(1)
				),
				datasets: [
					{
						...prev.datasets[0],
						data: totalAmounts,
						backgroundColor: backgroundColors,
						borderColor: borderColors,
					},
				],
			}));
		}
	}, [data]);

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				position: "bottom",
				labels: {
					color: "#CBD5E1", // slate-300 lisible sur fond sombre
					padding: 16,
					usePointStyle: true,
					pointStyle: "circle",
					font: {
						size: 12,
						weight: "500",
					},
				},
			},

			tooltip: {
				callbacks: {
					label: (context) => {
						const value = context.parsed ?? 0;
						return ` ${value.toLocaleString("fr-FR")} €`; // Affiche " 4000 €" au lieu de "€: 4000"
					},
				},
			},
		},

	};

	const handleLogout = async () => {
		try {
			await logout();
			// Vide complètement le cache Apollo (InMemoryCache) afin d'éviter
			// d'afficher les données de l'utilisateur précédent après reconnexion
			await client.clearStore();
			window.location.href = "/login";
		} catch (error) {
			console.error("Error logging out:", error);
			toast.error(error.message);
		}
	};

	return (
		<div className='w-full min-h-[calc(100vh-14rem)] max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex flex-col gap-6 sm:gap-8 lg:gap-10 items-center relative z-20'>
			{/* Barre supérieure : slogan + avatar + déconnexion */}
			<div className='w-full flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 pb-4 border-b border-gray-800/80'>
				<p className='text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-center sm:text-left relative z-50 bg-gradient-to-r from-white via-emerald-300 to-cyan-400 inline-block text-transparent bg-clip-text'>
					Track Smarter. Spend Better.
				</p>

				<div className='flex items-center gap-3 shrink-0'>
					<img
						src={authUserData?.authUser?.profilePicture}
						className='w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-teal-400/70 object-cover cursor-pointer hover:border-cyan-300 transition-colors'
						alt='Avatar'
					/>
					{!loading && (
						<button
							type='button'
							onClick={handleLogout}
							aria-label='Logout'
							className='inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-gray-800 bg-black/60 text-gray-300 hover:text-teal-400 hover:border-teal-500/50 transition-all duration-200 cursor-pointer'
						>
							<MdLogout className='w-5 h-5' />
						</button>
					)}
					{/* loading spinner */}
					{loading && (
						<div className='w-6 h-6 border-2 border-gray-700 border-t-teal-400 rounded-full animate-spin'></div>
					)}
				</div>
			</div>

			{/* Zone centrale : graphique Doughnut + formulaire */}
			<div className='w-full grid grid-cols-1 lg:grid-cols-2 items-stretch gap-6 sm:gap-8'>
				<div className='relative w-full flex justify-center items-center rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 p-4 sm:p-6 lg:p-8 overflow-hidden'>
					{/* Ligne lumineuse supérieure rappelant le Header */}
					<div className='absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400' />
					<div className='w-full max-w-[240px] h-[240px] sm:max-w-[310px] sm:h-[310px] md:max-w-[350px] md:h-[350px] lg:max-w-[380px] lg:h-[380px]'>
						{data?.categoryStatistics?.length > 0 ? (
							<Doughnut data={chartData} options={chartOptions} />
						) : (
							<div className='w-full h-full flex items-center justify-center text-sm text-gray-400 text-center'>
								No transaction data yet
							</div>
						)}
					</div>
				</div>

				<div className='w-full flex justify-center items-center'>
					<TransactionForm />
				</div>
			</div>

			{/* Liste des cartes de transactions */}
			<div className='w-full'>
				<Cards />
			</div>
		</div>
	);
};

export default HomePage;