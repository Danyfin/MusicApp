

export const Search = ({func}) => {
    return(
        <div className="flex justify-center items-center my-6 w-full">
            <input className="bg-white border-none py-3.5 px-5 rounded-xl text-[20px] w-full" placeholder="Поиск.." onChange={func}></input>
        </div>
    )
} 