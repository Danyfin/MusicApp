import { children } from 'react';
import logo from '../public/logo.svg';
import Image from 'next/image';

export const Logo = () =>{
    return(
        <div>
            <Image src={logo} alt='logo'/>
        </div>
    )
}

export const Title = ({children}) =>{
    return <span className='font-bold'>{children}</span>
}

export const Artist = ({children}) => {
    return <span>{children}</span>
}

export const Duratrion = ({children}) => {
    return <span>{children}</span>
}

export const Cover = ({src}) => {
    return(
        <Image src={src} alt='cover' height={47} width={47} className='h-[47] w-[47px] rounden-md'/>
        
    )
}