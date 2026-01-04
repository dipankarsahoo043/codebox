"use client"
import React, { useEffect, useState } from 'react'
import dynamic from "next/dynamic";
import 'react-splitter-layout/lib/index.css';
import {useParams} from 'next/navigation'
import axios from 'axios';
import { exercise } from '../../../_components/CourseList';
import ContentSection from './_components/ContentSection';

const SplitterLayout = dynamic(
  () => import("react-splitter-layout"),
  { ssr: false }
);

export type CourseExercise={
  chapterId:number,
  courseId:number,
  desc:string,
  name:string,
  exercises:exercise[],
  exerciseData: ExerciseData
}

type ExerciseData={
  chapterId:number,
  courseId:number,
  exerciseId:string,
  exerciseName:string,
  exercisesContent:ExercisesContent
}

type ExercisesContent={
  content:string,
  hint:string,
  hintXP:string,
  starterCode:any,
  task:string
}

function Playground() {
  const {courseId, chapterId, exerciseslug}=useParams();
  const[loading,setLoading]=useState(false);

  const [courseExerciseData,setCourseExerciseData]=useState<CourseExercise>();

  useEffect(()=>{
    GetexerciseCourseDetail();
  },[])

  const GetexerciseCourseDetail=async()=>{
    setLoading(true);
    const result=await axios.post('/api/exercise',{
      courseId:courseId,
      chapterId:chapterId,
      exerciseId:exerciseslug
    });
    setCourseExerciseData(result.data);
    setLoading(false);
  }
  return (
    <div className="border-t-4">
      <SplitterLayout percentage 
      primaryMinSize={40} secondaryInitialSize={60} >
        <div>
          <ContentSection courseExerciseData={courseExerciseData}
          loading={loading} />
        </div>
        <div>Code Editor</div>
      </SplitterLayout>
    </div>
  )
}

export default Playground