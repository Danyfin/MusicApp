import { Logo } from "../shared/ui"

export const Footer = () => {
    return(
        <div className=" bg-[#1D1D1D] w-full h-[193px] flex flex-col justify-center items-center gap-6 mt-auto">
            <Logo className="mb-8"/>
            <p className="font-[Inter] text-white font-normal text-[20px]">&#169; 2025 MUSIC. Все права защищены.</p>
        </div>
    )
} 