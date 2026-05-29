import { useQuery, useQueryClient } from '@tanstack/react-query'


const fetchDog = async () => {
  const response = await fetch('https://dogapi.dog/api/v2/breeds');
  if (!response.ok) throw new Error('Failed to fetch breeds');
  return response.json();
};

const breedDetail = async ({ queryKey }) => {
    const [_key, id] = queryKey;
    const response = await fetch(`https://dogapi.dog/api/v2/breeds/${id}`)
    if (!response.ok) throw new Error('Failed to fetch breed details');
    return response.json()
}

const fetchDogFacts= async () => {
  const response = await fetch('https://dogapi.dog/api/v2/facts');
  if (!response.ok) throw new Error('Failed to fetch facts');
  return response.json();
};

const fetchDogGroups= async () => {
  const response = await fetch('https://dogapi.dog/api/v2/groups');
  if (!response.ok) throw new Error('Failed to fetch dog groups');
  return response.json();
};



export function Breeds(){
    const { status, data, error } = useQuery({ queryKey: ['breeds'], queryFn: fetchDog, retry: 1 });
        if (status === 'pending') return <p>Loading...</p>;
        if (status === 'error') return <p>Error: {error?.message}</p>;
    return(
        <>
            <ul>
                {data.data.map((item) => (
                    <li key={item.id}>
                        {item.attributes.name}
                    </li>
                ))}
            </ul>
        </>
    )
}

export function BreedDetail({ id }){
    const{ status, data, error } = useQuery({ queryKey: ['breedDetails', id], queryFn: breedDetail, retry: 1});
        if (status === 'pending') return <p>Loading...</p>;
        if (status === 'error') return <p>Error: {error?.message}</p>;

    return(
        <>
            <h2>{data.data.attributes.name}</h2>
            <p>{data.data.attributes.description}</p>
            <p>Hypoallergenic: {data.data.attributes.hypoallergenic ? "Yes" : "No"}</p>
        </>
    )    
}
export function BreedFacts(){
     const { status, data, error } = useQuery({ queryKey: ['breedFacts'], queryFn: fetchDogFacts, retry: 1 });
        if (status === 'pending') return <p>Loading...</p>;
        if (status === 'error') return <p>Error: {error?.message}</p>;

    return(
        <>
            <ul>
                {data.data.map((item) => (
                    <li key={item.id}>
                        <p>Facts: {item.attributes.body}</p>
                    </li>
                ))}
            </ul>       
        </>
    )
}

export function BreedGroups(){
     const { status, data, error } = useQuery({ queryKey: ['breedGroups'], queryFn: fetchDogGroups, retry: 1 });
        if (status === 'pending') return <p>Loading...</p>;
        if (status === 'error') return <p>Error: {error?.message}</p>;

    return(
        <>
            <ul>
                {data.data.map((item) => (
                    <li key={item.id}>
                        <p>Groups: {item.attributes.name}</p>
                    </li>
                ))}
            </ul>       
        </>
    )
}



