import PokeCard from "../../components/PokeCard";
import { useState, useEffect } from "react";

export default function HomePage() {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const initialUrl = `https://pokeapi.co/api/v2/pokemon?limit=21`;

    async function load() {
        try {
            const response = await fetch(initialUrl);
            if (!response.ok) {
                throw new Error(response.statusText);
            }
            const json = await response.json();
            setData(json);
        } catch (error) {
            setError(error.message);
            setData(null);
        }
    }

    useEffect(() => {
        async function load() {
            try {
                const response = await fetch(initialUrl);
                const json = await response.json();

                // carico i dettagli di ogni Pokémon
                const detailedData = await Promise.all(
                    json.results.map(async (poke) => {
                        const res = await fetch(poke.url);
                        return await res.json();
                    })
                );

                setData(detailedData);
            } catch (error) {
                setError(error.message);
                setData(null);
            }
        }

        load();
    }, []);


    return (
        <div className="flex justify-center">
            <h1>Home Page</h1>
            <div className="glassContainer ">
                <div className=" grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ">
                    {error && <p>{error}</p>}
                    {data && data.map((poke) => (
                        <PokeCard key={poke.id} poke={poke} />
                    ))}
                </div>
            </div>
        </div>
    )
}