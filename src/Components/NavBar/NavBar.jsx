import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';
const navigation = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Pricing", path: "/pricing" },
  { id: 5, name: "Blog", path: "/blog" },
  { id: 6, name: "Contact", path: "/contact" }
];


const NavBar = () => {
    const [open, setOpen] = useState(false);
    const links = navigation.map(route => <Link key={route.id} route={route}></Link>);
    
    return (
        <nav className='flex justify-between mx-10 py-5'>
            <div className='flex gap-2'>
                <button className='cursor-pointer md:hidden' onClick={() => setOpen(!open)}>
                    { 
                        open ? 
                        <X></X> : 
                        <Menu></Menu> 
                    }
                </button>

                
                <ul className={`md:hidden absolute ${open ? 'top-16' : '-top-full'} bg-amber-200 duration-1000 p-5`}>
                    {
                        links
                    }
                </ul>

                <h3>My Navbar</h3>
            </div>
            <ul className='hidden md:flex gap-10'>
                {
                    links
                    // navigation.map(route => <Link key={route.id} route={route}></Link>);
                } 
            </ul>
            {/* <ul className='hidden md:flex gap-10'>
                {
                    navigation.map(route => <li key={route.id}><a href={route.path}>{route.name}</a></li>)
                }
            </ul> */}
            {/* <ul className='flex gap-10'>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
            </ul> */}

            <button>Sign In</button>
        </nav>
    );
};

export default NavBar;