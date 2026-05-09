import { addProjectsFromCSV } from '@/lib/project-database';

export async function POST(request: Request) {
  try {
    const projects = await request.json();

    if (!Array.isArray(projects) || projects.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No projects provided' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Validate required fields
    const validProjects = projects.filter(p =>
      p.title && p.abstraction && p.mechanism
    );

    if (validProjects.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No valid projects in the batch' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Add projects to database
    const createdProjects = addProjectsFromCSV(
      validProjects.map(p => ({
        title: p.title,
        abstraction: p.abstraction,
        mechanism: p.mechanism,
        domain: p.domain || undefined,
        keywords: p.keywords || [],
        createdBy: 'admin',
      }))
    );

    return new Response(
      JSON.stringify({
        success: true,
        count: createdProjects.length,
        projects: createdProjects,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('CSV upload error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to upload projects' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
