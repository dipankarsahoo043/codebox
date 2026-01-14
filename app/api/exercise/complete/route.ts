import { CompletedExerciseTable, EnrolledCourseTable,usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { eq, sql } from "drizzle-orm";

export async function POST(req: NextRequest){
   const {courseId,chapterId,exerciseId,xpEarned}=await req.json();
   const user=await currentUser();

   const result=await db.insert(CompletedExerciseTable).values({
      chapterId:chapterId,
        courseId:courseId,
        exerciseId:exerciseId,
        userId:user?.primaryEmailAddress?.emailAddress
}).returning();
    
    //Update Course XP Earned
    await db.update(EnrolledCourseTable).set({
        xpEarned: sql`${EnrolledCourseTable.xpEarned} + ${xpEarned}`
        //@ts-ignore
        }).where(eq(EnrolledCourseTable?.courseId,courseId));
        //Update User XP Earne points
        await db.update(usersTable).set({
            points: sql`${usersTable.points} + ${xpEarned}`
            //@ts-ignore
        }).where(eq(usersTable.email,user?.primaryEmailAddress?.emailAddress));

    return NextResponse.json(result);
}