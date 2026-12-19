import { Link } from "react-router-dom";
import { useState } from "react";
import InputField from "../components/InputField";
import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";
import { LOGIN } from "../graphql/mutations/user.mutation";


const LoginPage = () => {
	const [loginData, setLoginData] = useState({
		username: "",
		password: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setLoginData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const [login, { loading }] = useMutation(LOGIN, {
		refetchQueries: ["GetAuthenticatedUser"],
	});

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (!loginData.username || !loginData.password) {
				return toast.error("Please fill in all fields");
			}
			await login({
				variables: {
					input: loginData,
				},
			});
		} catch (error) {
			console.error("Error logging in:", error);
			toast.error(error.message);
		}
	};

	return (
		<div className='w-full min-h-[calc(100vh-14rem)] flex justify-center items-center py-8 sm:py-12 px-2 sm:px-4'>
			<div className='relative z-50 w-full max-w-md rounded-2xl border border-gray-800 bg-black/75 backdrop-blur-md shadow-2xl shadow-teal-950/30 overflow-hidden'>
				{/* Ligne lumineuse supérieure rappelant le Header */}
				<div className='w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400' />

				<div className='w-full p-6 sm:p-8'>
					<div className='text-center mb-6 sm:mb-8'>
						<h1 className='text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-300 bg-clip-text text-transparent'>
							Login
						</h1>
						<p className='mt-2 text-xs sm:text-sm font-medium text-gray-400'>
							Welcome back! Log in to your account
						</p>
					</div>

					<form className='space-y-4 sm:space-y-5' onSubmit={handleSubmit}>
						<InputField
							label='Username'
							id='username'
							name='username'
							value={loginData.username}
							onChange={handleChange}
						/>
						<InputField
							label='Password'
							id='password'
							name='password'
							type='password'
							value={loginData.password}
							onChange={handleChange}
						/>

						<div className='pt-2'>
							<button
								type='submit'
								className='w-full py-2.5 sm:py-3 px-4 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

								disabled={loading}
							>
								{loading ? "Loading..." : "Login"}
							</button>
						</div>
					</form>

					<div className='mt-6 text-xs sm:text-sm text-gray-400 text-center'>
						<p>
							{"Don't"} have an account?{" "}
							<Link
								to='/signup'
								className='font-medium text-teal-400 hover:text-cyan-300 hover:underline transition-colors'
							>
								Sign Up
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;