import { Breeds, BreedDetail, BreedFacts, BreedGroups} from './Breeds.jsx' 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


const queryClient = new QueryClient();


function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <Breeds/> 
      <BreedDetail id={2}/>
      <BreedFacts/>
      <BreedGroups/>
    </QueryClientProvider>
  )
}

export default App
