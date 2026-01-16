"use client";

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import Link from 'next/link'
import { UserButton, useUser } from '@clerk/nextjs'
import { usePathname } from 'next/navigation';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Course } from '../(routes)/courses/_components/CourseList';

 const courses = [
{
id: 1,
name: 'HTML',
desc: 'Learn the fundamentals of HTML and build the structure of modern web pages.',
path: '/course/1/detail'
},
{
id: 2,
name: 'CSS',
desc:'Master CSS to style and design responsive, visually appealing web layouts.',
path:'/course/2/detail'
},
{
id: 3,
name: 'React',
desc: 'Build dynamic and interactive web applications using the React JavaScript library.',
path: '/course/3/detail'
},
{
id: 4,
name:'React Advanced',
desc:'Deep dive into advanced React concepts including hooks, state management, performance optimization, and architectural patterns.',
path: '/course/4/detail'
},
{
id: 5,
name: 'Python',
desc: 'Learn Python programming from basics to intermediate level, covering logic building, functions,and real-world applications.',
path: '/course/5/detail'
},
{
id: 6,
name: 'Python Advanced',
desc:'Master advanced Python concepts such as OOP, modules, APIs, data processing, and automation.',
path:'/course/6/detail'
},
{
id: 7,
name:'Generative AI',
desc:'Explore prompt engineering, LLMs, embeddings, image generation, and build GenAI-powered applications.',
path: '/course/7/detail'
},
{
id: 8,
name: 'Machine Learning',
desc: 'Understand the basics of machine learning, including algorithms, data preprocessing, and model evaluation.',
path: '/course/8/detail'
},
{
id: 9,
name: 'JavaScript',
desc: 'Learn the fundamentals of JavaScript, the programming language of the web, including syntax, DOM manipulation, and event handling.',
path: '/course/9/detail'
}  
];

function Header() {
  const {user}=useUser();
  const path=usePathname();
  const {exerciseslug}=useParams();
  

  return (
    <div className='p-4 max-w-7xl flex justify-between items-center w-full'>
        <div className="flex items-center gap-2">
        <Image src={"/logo.png"} alt="Logo" width={40} height={40} />
        <h2 className='font-bold text-3xl font-game'>CodeBox</h2>
        </div>
        {/* Navbar */}
      {!exerciseslug ? <NavigationMenu>
  <NavigationMenuList className='gap-8'>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className='grid md:grid-cols-2 gap-2 sm:w-[400px] md:w-[500px] lg:w-[600px]'>
            {courses.map((course,index) => (
                <div key={index} className='p-2 border rounded-md hover:bg-accent hover:cursor-pointer'>
                    <h2 className='font-medium'>{course.name}</h2>
                    <p className='text-xs'>{course.desc}</p>
                </div>
            ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
        <NavigationMenuLink>
            <Link href={"/projects"}>Projects</Link>
        </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
        <NavigationMenuLink>
            <Link href={"/pricing"}>Pricing</Link>
        </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
        <NavigationMenuLink>
            <Link href={"/contact-us"}>Contact Us</Link>
        </NavigationMenuLink>
        </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>:
<h2 className='text-2xl font-game'>{exerciseslug?.toString()?.replaceAll("-"," ").toLocaleUpperCase()}</h2>
}
        {/*Signup Button */}
  {!user ?      
  <Link href={'/sign-in'}>
  <Button className="font-game text-2xl" variant={'pixel'}>Sign Up</Button>
  </Link>
  : <div className='flex gap-4 items-center'>
    <Button className="font-game text-2xl" variant={'pixel'}>Dashboard</Button>
    <UserButton />
    </div>
  }

    </div>
  )
}

export default Header