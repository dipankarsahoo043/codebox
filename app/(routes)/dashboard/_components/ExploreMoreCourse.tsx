import React from 'react'
import CourseList from '../../courses/_components/CourseList'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function ExploreMoreCourse() {
  return (
    <div>
        <div>
        <h2 className='text-3xl mb-2 font-game'>Explore other Courses</h2>
        <Link href={'/courses'}>
        <Button className='font-game text-lg' variant={'pixel'}>View All</Button>
        </Link>
        </div>
        <CourseList smallerCard={true} maxLimit={5}/>
    </div>
  )
}

export default ExploreMoreCourse