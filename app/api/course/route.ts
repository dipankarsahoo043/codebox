import {db} from '@/config/db';
import {CourseChaptersTable, CourseTable} from '@/config/schema';
import { asc, desc, eq } from 'drizzle-orm';
import {NextResponse, NextRequest} from 'next/server';

export async function GET(req: NextRequest) {
    
    const {searchParams}=new URL(req.url);
    const courseId=searchParams.get('courseid')
    
    if(courseId){
        const result=await db.select().from(CourseTable)
        //@ts-ignore
        .where(eq(CourseTable.courseId,courseId));
        
        const chapterResult=await db.select().from(CourseChaptersTable)
        //@ts-ignore
        .where(eq(CourseChaptersTable.courseId,courseId));

        return NextResponse.json(
            {
                ...result[0],
                chapters:chapterResult
            }
        );
    }
    else{
    const result = await db.select().from(CourseTable).orderBy(asc(CourseTable.courseId));
    return NextResponse.json(result);
    }
}