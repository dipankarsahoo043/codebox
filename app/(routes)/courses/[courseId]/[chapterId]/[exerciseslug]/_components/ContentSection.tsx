import React from 'react'
import { CourseExercise } from '../page'
import { Skeleton } from '@/components/ui/skeleton'
import { Lightbulb } from 'lucide-react'

type Props = {
  courseExerciseData: CourseExercise | undefined
  loading: boolean
}

function ContentSection({ courseExerciseData, loading }: Props) {
  if (
    loading ||
    !courseExerciseData ||
    !courseExerciseData.exerciseData ||
    !courseExerciseData.exerciseData.exercisesContent
  ) {
    return <Skeleton className="w-full h-full rounded-2xl m-10" />
  }
  
  const ContentInfo=courseExerciseData?.exerciseData;
  return (
    <div className='p-10'>
        <div>
            <h2 className='font-game text-3xl my-3'>{courseExerciseData?.exerciseData?.exerciseName}</h2>
      <div
        dangerouslySetInnerHTML={{
          __html: ContentInfo?.exercisesContent?.content
        }}
      />
      <div>
        <h2 className='font-game text-3xl mt-4'>Task</h2>
        <div className='p-4 border rounded-2xl bg-zinc-800' dangerouslySetInnerHTML={{__html:ContentInfo?.exercisesContent?.task}} />
      </div>

      <div>
        <h2 className='font-game text-3xl mt-4 flex gap-2 items-center text-yellow-400'> <Lightbulb /> Hint</h2>
        <div className='p-4 border rounded-2xl bg-zinc-800' dangerouslySetInnerHTML={{__html:ContentInfo?.exercisesContent?.hint}} />
      </div>
      </div>
    </div>
  )
}

export default ContentSection
