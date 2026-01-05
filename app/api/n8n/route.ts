import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { transcript, sessionId } = body;

    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!n8nWebhookUrl) {
      console.error('N8N_WEBHOOK_URL is not set');
      return NextResponse.json({ error: 'Webhook configuration missing' }, { status: 500 });
    }

    // Send to n8n
    await axios.post(n8nWebhookUrl, {
      transcript,
      sessionId,
      timestamp: new Date().toISOString(),
      source: 'Simli Sales Agent'
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending to n8n:', error);
    return NextResponse.json({ error: 'Failed to send transcript' }, { status: 500 });
  }
}
