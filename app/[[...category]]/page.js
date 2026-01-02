import React from 'react'
import HomeContainer from "@/containers/home" 
import Movies from "@/mocks/movies.json"
import { resolve } from 'path';

async function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve,ms));
}

async function HomePage({ params }) {
    const _params = await params;
    await delay(2000);
    console.log(process.env.API_KEY);
    
    let selectedcategory;
    if(_params.category?.length>0){
        selectedcategory = true;
    }
    return (
        <HomeContainer selectedcategory={{
            id: _params.category?.[0] ?? '',
            movies: selectedcategory ? Movies.results.slice(0, 7) : [],
        }} />
    );
}

export default HomePage;
