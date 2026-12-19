import { useState } from "react";
import { Link } from "react-router-dom";
import RadioButton from "../components/RadioButton";
import InputField from "../components/InputField";
import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";
import { SIGN_UP } from "../graphql/mutations/user.mutation";

const SignUpPage = () => {
	const [signUpData, setSignUpData] = useState({
		name: "",
		username: "",
		password: "",
		gender: "",
	});

	// À l'intérieur du composant :
	const [signup, { loading }] = useMutation(SIGN_UP, {
		refetchQueries: ["GetAuthenticatedUser"],
	});

	const handleChange = (e) => {
		const { name, value, type } = e.target;

		if (type === "radio") {
			setSignUpData((prevData) => ({
				...prevData,
				gender: value,
			}));
		} else {
			setSignUpData((prevData) => ({
				...prevData,
				[name]: value,
			}));
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await signup({
				variables: {
					input: signUpData,
				},
			});
		} catch (error) {
			console.error("Error:", error);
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
							Sign Up
						</h1>
						<p className='mt-2 text-xs sm:text-sm font-medium text-gray-400'>
							Join to keep track of your expenses
						</p>
					</div>

					<form className='space-y-4 sm:space-y-5' onSubmit={handleSubmit}>
						<InputField
							label='Full Name'
							id='name'
							name='name'
							value={signUpData.name}
							onChange={handleChange}
						/>
						<InputField
							label='Username'
							id='username'
							name='username'
							value={signUpData.username}
							onChange={handleChange}
						/>
						<InputField
							label='Password'
							id='password'
							name='password'
							type='password'
							value={signUpData.password}
							onChange={handleChange}
						/>

						<div className='flex flex-wrap items-center gap-6 sm:gap-10 pt-1 text-gray-200'>
							<RadioButton
								id='male'
								label='Male'
								name='gender'
								value='male'
								onChange={handleChange}
								checked={signUpData.gender === "male"}
							/>
							<RadioButton
								id='female'
								label='Female'
								name='gender'
								value='female'
								onChange={handleChange}
								checked={signUpData.gender === "female"}
							/>
						</div>

						<div className='pt-2'>
							<button
								type='submit'
								className='w-full py-2.5 sm:py-3 px-4 rounded-lg font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
								disabled={loading}
							>
								{loading ? "Loading..." : "Sign Up"}
							</button>
							
						</div>
					</form>

					<div className='mt-6 text-xs sm:text-sm text-gray-400 text-center'>
						<p>
							Already have an account?{" "}
							<Link
								to='/login'
								className='font-medium text-teal-400 hover:text-cyan-300 hover:underline transition-colors'
							>
								Login here
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignUpPage;