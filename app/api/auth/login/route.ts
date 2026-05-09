export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'Email and password are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // In production, this would:
    // 1. Verify credentials against a database
    // 2. Check password hash with bcrypt
    // 3. Return user role from database

    // For demo, determine role based on email pattern
    let role = 'user';
    if (email.includes('admin')) {
      role = 'admin';
    }

    const user = {
      id: Math.random().toString(36).substring(7),
      email,
      role,
    };

    // In production, you would set a secure HTTP-only session cookie here
    const response = new Response(JSON.stringify(user), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return new Response(
      JSON.stringify({ error: 'Login failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
