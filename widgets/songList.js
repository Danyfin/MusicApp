'use client'

import { Song } from "./song";
import trackList from "../src/app/assets/tracksList";
import { useState } from "react";


export const SongList = ({songs}) =>{
    return(
        <div className="gap-2.5 bg-white p-3 rounded-xl mx-60 flex flex-col justify-center items-center w-full mb-[33px]">
            {songs.map((track) =>
                (<Song key={track.id} {...track}/>)

            )}
        </div>
    )
}