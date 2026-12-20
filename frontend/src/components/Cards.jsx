import { GET_TRANSACTIONS } from "../graphql/queries/transaction.query";
import { useQuery } from "@apollo/client";
import Card from "./Card";
import { GET_USER_AND_TRANSACTIONS, GET_AUTHENTICATED_USER } from "../graphql/queries/user.query";

const Cards = () => {

	const { data, loading } = useQuery(GET_TRANSACTIONS);
	const { data: authUserData } = useQuery(GET_AUTHENTICATED_USER);
	const { data: userAndTransactions } = useQuery(GET_USER_AND_TRANSACTIONS, {
		variables: { userId: authUserData?.authUser?._id }
	});

	return (
		<div className='w-full px-2 sm:px-6 lg:px-10 min-h-[40vh]'>
			<p className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-center my-8 sm:my-10 bg-gradient-to-r from-white via-emerald-300 to-cyan-400 text-transparent bg-clip-text'>
				History
			</p>
			<div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 justify-start mb-16 sm:mb-20'>
				{!loading &&
          data?.transactions.map((transaction) => (
            <Card key={transaction._id} transaction={transaction} authUser={authUserData?.authUser} />
          ))}
			</div>
			{!loading && data?.transactions?.length === 0 && (
        <p className="text-2xl font-bold text-center w-full">
          No transaction history found.
        </p>
      )}
		</div>
	);
};

export default Cards;