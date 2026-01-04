import {db} from "@/config/db";
import { CourseChaptersTable,ExerciseTable } from "@/config/schema";
import { gt } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

const DATA=[
    {
  courseId: 2,
  exerciseId: "explore-the-web-skeleton",
  exerciseName: "Explore the Web Skeleton",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Welcome, explorer. Every web page begins with a hidden skeleton.</p>
  <p>This skeleton gives structure, order, and stability to the page.</p>
  <p>The journey starts with <code>&lt;!DOCTYPE html&gt;</code>, which activates modern HTML rules.</p>
  <p>The <code>&lt;html&gt;</code> tag wraps your entire world.</p>
  <p>Inside it, the <code>&lt;head&gt;</code> stores secrets like metadata and the title.</p>
  <p>The <code>&lt;title&gt;</code> names your world on the browser tab.</p>
  <p>The <code>&lt;body&gt;</code> is where visible content lives.</p>
  <p>Headings, paragraphs, images, and links all appear here.</p>
  <p>If the skeleton is broken, the page becomes unstable.</p>
  <p>Correct structure ensures consistent behavior across browsers.</p>
  <p>Learning the skeleton makes all future HTML tasks easier.</p>
  <p>This mission trains you to recognize and build the foundation.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Create a valid HTML skeleton.</p>
  <p>Include <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang="en"&gt;</code>, <code>&lt;head&gt;</code>, and <code>&lt;body&gt;</code>.</p>
  <p>Add a <code>&lt;title&gt;</code> with the text <strong>Web Skeleton Adventure</strong>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Start with <code>&lt;!DOCTYPE html&gt;</code>.</p>
  <p>Wrap everything inside <code>&lt;html lang="en"&gt;</code>.</p>
  <p>The title must be inside the head.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title></title>
</head>
<body>

</body>
</html>`
    }
  },
  regex: "(?i)<title>\\s*Web Skeleton Adventure\\s*</title>",
  output: "<title>Web Skeleton Adventure</title>",
  hintXp: 30
},

{
  courseId: 2,
  exerciseId: "build-your-base-camp",
  exerciseName: "Build Your Base Camp",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Every adventurer needs a safe base camp.</p>
  <p>In HTML, this camp is built using headings and paragraphs.</p>
  <p>The <code>&lt;h1&gt;</code> acts as your main banner.</p>
  <p>It tells visitors what the page is about.</p>
  <p>Paragraphs using <code>&lt;p&gt;</code> hold your story.</p>
  <p>Text inside paragraphs is easy to read and structured.</p>
  <p>Using correct tags improves clarity and accessibility.</p>
  <p>Headings create hierarchy on the page.</p>
  <p>Paragraphs provide meaningful descriptions.</p>
  <p>This structure helps users scan content easily.</p>
  <p>Good structure is a sign of a skilled builder.</p>
  <p>Your camp must be strong before you explore further.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Add a heading <code>&lt;h1&gt;</code> with the text <strong>Welcome to Base Camp</strong>.</p>
  <p>Add a paragraph <code>&lt;p&gt;</code> with the text <strong>Prepare yourself for the HTML adventure!</strong>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Use one <code>&lt;h1&gt;</code> inside the body.</p>
  <p>Place the paragraph below the heading.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Base Camp</title>
</head>
<body>

</body>
</html>`
    }
  },
  regex: "<h1>\\s*Welcome to Base Camp\\s*</h1>[\\s\\S]*<p>\\s*Prepare yourself for the HTML adventure!\\s*</p>",
  output: "<h1>Welcome to Base Camp</h1><p>Prepare yourself for the HTML adventure!</p>",
  hintXp: 35
},

{
  courseId: 2,
  exerciseId: "name-your-world",
  exerciseName: "Name Your World",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Every world needs a name.</p>
  <p>In HTML, the name lives inside the <code>&lt;title&gt;</code>.</p>
  <p>The title appears on the browser tab.</p>
  <p>It also appears in bookmarks and search results.</p>
  <p>A clear title improves usability.</p>
  <p>The title must be placed inside the <code>&lt;head&gt;</code>.</p>
  <p>Titles should be short and meaningful.</p>
  <p>They describe the purpose of the page.</p>
  <p>Search engines rely on titles heavily.</p>
  <p>Incorrect placement breaks page semantics.</p>
  <p>This task strengthens your page identity.</p>
  <p>Name your world wisely.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Set the page title to <strong>My Adventure World</strong>.</p>
  <p>The title must be inside the <code>&lt;head&gt;</code>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Edit the <code>&lt;title&gt;</code> tag inside the head.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title></title>
</head>
<body>

</body>
</html>`
    }
  },
  regex: "(?i)<title>\\s*My Adventure World\\s*</title>",
  output: "<title>My Adventure World</title>",
  hintXp: 30
},

{
  courseId: 2,
  exerciseId: "break-and-repair",
  exerciseName: "Break & Repair",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Even strong fortresses can crack.</p>
  <p>Broken HTML causes unpredictable behavior.</p>
  <p>Every opening tag must have a closing tag.</p>
  <p>Incorrect nesting breaks structure.</p>
  <p>Browsers try to fix errors but may fail.</p>
  <p>Repairing HTML improves reliability.</p>
  <p>Headings and paragraphs must be complete.</p>
  <p>Closing tags must match opening tags.</p>
  <p>Attention to detail is critical.</p>
  <p>This mission trains debugging skills.</p>
  <p>Fix the broken structure carefully.</p>
  <p>Restore the fortress to its full strength.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Fix the broken HTML.</p>
  <p>Add a complete <code>&lt;h1&gt;</code> with <strong>Fortress Repaired</strong>.</p>
  <p>Add a paragraph with <strong>Your castle is strong again!</strong>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Check for missing closing tags.</p>
  <p>Ensure correct nesting order.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Broken Fortress</title>
</head>
<body>
  <h1>Fortress Repaired
  <p>Your castle is strong again!
</body>
</html>`
    }
  },
  regex: "<h1>\\s*Fortress Repaired\\s*</h1>[\\s\\S]*<p>\\s*Your castle is strong again!\\s*</p>",
  output: "<h1>Fortress Repaired</h1><p>Your castle is strong again!</p>",
  hintXp: 40
},

{
  courseId: 2,
  exerciseId: "html-detective",
  exerciseName: "HTML Detective",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Put on your detective hat.</p>
  <p>Your mission is to find hidden HTML mistakes.</p>
  <p>Unclosed tags are common suspects.</p>
  <p>Typos can break the entire layout.</p>
  <p>Incorrect nesting causes confusion.</p>
  <p>Titles must stay inside the head.</p>
  <p>Text belongs inside the body.</p>
  <p>Every tag must be intentional.</p>
  <p>Small errors create big problems.</p>
  <p>Detectives observe carefully.</p>
  <p>Fixing errors builds confidence.</p>
  <p>Case closed when structure is correct.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Fix the HTML structure.</p>
  <p>Add a heading <code>&lt;h1&gt;</code> with <strong>Detective Mode</strong>.</p>
  <p>Add a paragraph with <strong>All HTML errors are found!</strong>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Look for unclosed tags.</p>
  <p>Fix incorrect nesting.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Detective Task</title>
</head>
<body>
  <h1>Detective Mode
  <p>All HTML errors are found!
</body>
</html>`
    }
  },
  regex: "<h1>\\s*Detective Mode\\s*</h1>[\\s\\S]*<p>\\s*All HTML errors are found!\\s*</p>",
  output: "<h1>Detective Mode</h1><p>All HTML errors are found!</p>",
  hintXp: 45
},

{
  courseId: 2,
  exerciseId: "element-collector",
  exerciseName: "Element Collector",
  chapterId: 1,
  exercisesContent: {
    content: `
<body style="font-family: Arial, sans-serif; line-height:1.6;">
  <p>Welcome, Element Collector.</p>
  <p>Your task is to gather HTML artifacts.</p>
  <p>Headings provide structure.</p>
  <p>Paragraphs deliver information.</p>
  <p>Lists organize related items.</p>
  <p>Unordered lists group content clearly.</p>
  <p>List items hold individual entries.</p>
  <p>Combining elements builds rich pages.</p>
  <p>Correct structure improves readability.</p>
  <p>Collectors value organization.</p>
  <p>This quest tests multiple elements.</p>
  <p>Gather them carefully.</p>
</body>
    `,
    task: `
<body style="font-family: Arial, sans-serif;">
  <p>Add a heading <code>&lt;h1&gt;</code> with <strong>Element Collection</strong>.</p>
  <p>Add a paragraph with <strong>Gather all HTML treasures!</strong>.</p>
  <p>Add an unordered list with three items: <strong>Headings</strong>, <strong>Paragraphs</strong>, <strong>Links</strong>.</p>
</body>
    `,
    hint: `
<body style="font-family: Arial, sans-serif;">
  <p>Use <code>&lt;ul&gt;</code> and <code>&lt;li&gt;</code>.</p>
</body>
    `,
    starterCode: {
      "/index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Element Collector</title>
</head>
<body>

</body>
</html>`
    }
  },
  regex: "<h1>\\s*Element Collection\\s*</h1>[\\s\\S]*<p>\\s*Gather all HTML treasures!\\s*</p>[\\s\\S]*<ul>[\\s\\S]*<li>\\s*Headings\\s*</li>[\\s\\S]*<li>\\s*Paragraphs\\s*</li>[\\s\\S]*<li>\\s*Links\\s*</li>",
  output: "<h1>Element Collection</h1><p>Gather all HTML treasures!</p><ul><li>Headings</li><li>Paragraphs</li><li>Links</li></ul>",
  hintXp: 35
}
];

export async function GET(req: NextRequest) {

    DATA.forEach(async (item)=>{
        await db.insert(ExerciseTable).values({
            courseId: item?.courseId,
            chapterId: item?.chapterId,
            exerciseId: item?.exerciseId,
            exerciseName: item?.exerciseName,
            exercisesContent: item?.exercisesContent
        })
    })
    return NextResponse.json('Success')
}