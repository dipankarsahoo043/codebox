import {db} from '@/config/db';
import {CourseTable} from '@/config/schema';
import {NextResponse, NextRequest} from 'next/server';

export async function GET(req: NextRequest) {

    const result = await db.select().from(CourseTable);
    return NextResponse.json(result);
}