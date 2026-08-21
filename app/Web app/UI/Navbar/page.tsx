'use client';
import Image from "next/image";
import Link from "next/link";


const Navbar = () => {
    return (<>
       <nav>
        <Image src='/spicyeats_logo.png' alt='logo' width={100} height={100} />
        <div>
            <Link href='/'>Home</Link>
            <Link href='/about'>About</Link>
            <Link href='/menu'>Menu</Link>
            <Link href='/contact'>Contact</Link>
            <Link href='/login'>Login</Link>
        </div>
       </nav>
    </>);
}

export default Navbar;