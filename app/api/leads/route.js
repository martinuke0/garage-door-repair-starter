export async function POST(req) {
  const data = await req.json();
  // TODO: send to email, Airtable, Slack, or CRM
  // For now just log and acknowledge
  console.log('New garage door lead:', data);
  return Response.json({ success: true, message: 'Lead received' });
}
