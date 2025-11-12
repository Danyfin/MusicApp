'use client'

import Image from "next/image"
import pick from "../public/pick.png"
import heart from "../public/heart.svg"
import { Cover, Title, Artist, Duratrion} from "../shared/ui"
import secondsToMMS from "../src/utils/secondsToMMS"
import { AudioContext } from "@/context/audioContext"
import { createContext, useContext } from "react"



export const Song = (track) => {
    const {id, src, preview, title, artists, duration} = track;

    const formatedDuration =  secondsToMMS(duration);

    const {currentTrack, isPlaying, handleToggleAudio} = useContext(AudioContext);
    
    const isCurrentTrack = currentContext.id === id;

    return(
        <div className="flex flex-row justify-between w-full bg-[#F1F1F1] py-[9px] px-4 rounded-[10px] items-center" onClick={() => handleToggleAudio(track)}>
            <div className="flex flex-row gap-3">
                <Cover src={preview}/>
                <div className="flex flex-col font-[14px]">
                    <Title children={title}/>
                    <Artist children={artists}/>
                </div>
            </div>
            <div className="flex flex-row gap-[13px] items-center">
                <Image src={heart} alt='like'/>
                <Duratrion children={formatedDuration}/>
            </div>
        </div>
    )
}