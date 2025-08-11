//@ts-nocheck
import Results from "@/components/Results";
import Image from "next/image";
import Error from "./error";
import loading from "./loading";
const API_KEY = process.env.API_KEY;

export default async function Home({ searchParams }) {
  const genre = searchParams.genre || "fetchTrending";
  
  let movie = [];
   let hasError = false;
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/${
        genre === "fetchTopRated" ? "movie/top_rated" : "trending/all/week"
      }?api_key=${API_KEY}&language=en-US&page=1`,
      { next: { revalidate: 1000 } }
    );

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    movie = data.results;
    
  } catch (err) {
    console.error("Fetch error:", err);
    hasError = true;
  }
  if (hasError) {
    return <Error />;
  }
  return <>
  <div>
    <Results results={movie}/>
  </div>
  </>;
}
