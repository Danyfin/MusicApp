import { Cover, Title, Artist} from "../shared/ui"
import pick from "../public/pick.png"
import Image from "next/image"
import heart from "../public/heart.svg"
import play from "../public/play.svg"
import next from "../public/next.svg"
import back from "../public/back.svg"
import sound from "../public/sound.svg"



export const CurrentSong = () =>{
    return(
        <div className="flex px-5 py-3.5 bg-[#FFFFFF] w-full rounded-[13px] justify-between items-center">
            <div className="flex gap-5 flex-1">
                <Cover src={pick}/>
                <div className="flex flex-col">
                    <Title children="I am music"/>
                    <Artist children="PlayBoi Carti" />
                </div>
            </div>
            
            <div className="flex gap-3 justify-center items-center flex-1">
                <Image src={back} alt="prev"/>
                <Image src={play} alt="play"/>
                <Image src={next} alt="next"/>
            </div>
            
            <div className="flex gap-3 justify-end flex-1">
                <Image src={heart} alt="like" />
                <Image src={sound} alt="sound" />
            </div>
        </div>
    )
}