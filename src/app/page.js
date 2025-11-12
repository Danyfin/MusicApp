'use client'

import { Logo } from '../../shared/ui';
import { Footer } from '../../widgets/footer';
import { Header } from '../../widgets/header';
import { Search } from '../../widgets/search';
import { Song } from '../../widgets/song';
import { CurrentSong } from '../../widgets/currentSong';
import { SongList } from '../../widgets/songList';
import { useState } from 'react';
import tracksList from './assets/tracksList';


const runSearch = (query) =>{
  if(!query){
    return tracksList;
  }

  const lowerCaseQuery = query.toLowerCase();

  return tracksList.filter((track) =>
  track.title.toLowerCase().includes(lowerCaseQuery) || track.artists.toLowerCase().includes(lowerCaseQuery))
}


export default function Home() {
const [tracks, setTracks] = useState(tracksList);

const handleChange = (event) =>{
  const foundTracks = runSearch(event.target.value);
  setTracks(foundTracks);
};

  return (
    <div className="bg-[#B4B4B4] min-h-screen flex flex-col">
     <Header />
        <div className="flex flex-col justify-start
        items-center mx-60 flex-1 mb-8">
         <Search func={handleChange}/>
         <SongList songs={tracks}/>
         <div className='sticky w-356 bottom-8 shadow-xl'>
         <CurrentSong />
         </div>
        </div>
     <Footer/>
    </div>
);
}
