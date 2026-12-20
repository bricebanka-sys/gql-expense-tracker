import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from "react-router-dom";
import GridBackground from "./components/ui/GridBackground.jsx";
import App from './App.jsx';
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";


const client = new ApolloClient({
  // uri correspond à l'endpoint GraphQL de notre serveur backend
  uri : import.meta.env.VITE_NODE_ENV === "development"
    ? "http://localhost:4000/graphql"
    : "/graphql",
  // InMemoryCache met en cache les résultats des requêtes pour optimiser les performances
  cache: new InMemoryCache(),
  // Envoie les cookies (ex. : session HttpOnly) avec chaque requête vers le serveur
  credentials: "include",
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
		<BrowserRouter>
			<GridBackground>
				<ApolloProvider client={client}>
          <App />
        </ApolloProvider>
			</GridBackground>
		</BrowserRouter>
	</StrictMode>
)
