import {db} from '@/config/db';
import {CompletedExerciseTable, CourseChaptersTable, CourseTable, EnrolledCourseTable} from '@/config/schema';
import { asc, desc, eq } from 'drizzle-orm';
import {NextResponse, NextRequest} from 'next/server';
import {and} from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server';

export async function GET(req: NextRequest) {
    
    const {searchParams}=new URL(req.url);
    const courseId=searchParams.get('courseid')
    const user=await currentUser();
    
    if(courseId){
        const result=await db.select().from(CourseTable)
        //@ts-ignore
        .where(eq(CourseTable.courseId,courseId));
        
        const chapterResult=await db.select().from(CourseChaptersTable)
        //@ts-ignore
        .where(eq(CourseChaptersTable.courseId,courseId));
        
        const enrolledCourse=await db.select().from(EnrolledCourseTable)
        //@ts-ignore
        .where(and(eq(EnrolledCourseTable?.courseId,courseId),eq(EnrolledCourseTable.userId,user?.primaryEmailAddress?.emailAddress)));

        const isEnrolledCourse=enrolledCourse?.length>0?true:false;

        const completedExcercises=await db.select().from(CompletedExerciseTable)
        //@ts-ignore
        .where(and(eq(CompletedExerciseTable.courseId,courseId),eq(CompletedExerciseTable.userId,user?.primaryEmailAddress?.emailAddress)))
        .orderBy(desc(CompletedExerciseTable?.courseId),desc(CompletedExerciseTable?.exerciseId));
        
        return NextResponse.json(
            {
                ...result[0],
                chapters:chapterResult,
                userEnrolled:isEnrolledCourse,
                courseEnrolledInfo:enrolledCourse[0],
                completedExcercises:completedExcercises
            }
        );
    }
    else{
    const result = await db.select().from(CourseTable).orderBy(asc(CourseTable.courseId));
    return NextResponse.json(result);
    }
}