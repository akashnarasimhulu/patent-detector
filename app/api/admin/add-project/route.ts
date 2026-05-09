import { addProject } from '@/lib/project-database';

export async function POST(request: Request) {
  try {
    const { title, abstraction, mechanism, domain } = await request.json();

    if (!title || !abstraction || !mechanism) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: title, abstraction, mechanism' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const newProject = addProject({
      title,
      abstraction,
      mechanism,
      domain: domain || undefined,
      keywords: [],
      createdBy: 'admin',
    });

    return new Response(
      JSON.stringify(newProject),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Add project error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to add project' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
