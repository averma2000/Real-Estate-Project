"use client"

import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

function Header() {
  const path =usePathname();

  useEffect(() => {
    console.log(path);
  },[])
  return (
    <div className='p-6 px-6 flex justify-between shadow-sm fixed top-0 w-full z-10 bg-white'>
      <div className='flex gap-12 items-center'>
      <Image src={"/logo.svg"} alt="Logo" width={150} height={150} />
      <ul className='hidden md:flex gap-10'>
        <Link href={'/'}><li className={`'hover:text-purple-700 font-medium text-sm cursor-pointer' ${path=='/'&&'text-purple-700'}`} >For Sale</li></Link>
        <li className='hover:text-purple-700 font-medium text-sm cursor-pointer'>For Rent</li>
        <li className='hover:text-purple-700 font-medium text-sm cursor-pointer'>Agent Finders</li>
      </ul>
      </div>

      <div className='flex gap-2'>
        <Button className="flex gap-2 bg-purple-800"><Plus className='h-5 w-5'/> Post New ADD</Button>
        <Button variant="outline`">Login</Button>
        
      </div>
    </div>
  )
}

export default Header
