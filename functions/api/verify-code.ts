// Cloudflare Pages Function: /api/verify-code
// Binds to a Cloudflare KV namespace named COMPASSMAP_PASSES in wrangler.toml / Pages settings.

interface Env {
  COMPASSMAP_PASSES?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string, options?: { expirationTtl?: number }) => Promise<void>;
  };
}

interface PassRecord {
  code: string;
  phone?: string;
  email?: string;
  expiresAt: string;
  deviceIds: string[];
  maxDevices: number;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  try {
    const body = (await context.request.json()) as { code?: string; deviceId?: string };
    const code = (body.code || '').replace(/\D/g, '').slice(0, 6);
    const deviceId = (body.deviceId || '').trim().slice(0, 80);

    if (code.length !== 6 || !deviceId) {
      return Response.json(
        { valid: false, error: 'Enter a valid 6-digit pass code.' },
        { status: 400 }
      );
    }

    const kv = context.env.COMPASSMAP_PASSES;
    if (!kv) {
      return Response.json(
        { valid: false, error: 'Worker KV store not configured yet.' },
        { status: 503 }
      );
    }

    const raw = await kv.get(`pass:${code}`);
    if (!raw) {
      return Response.json(
        { valid: false, error: 'Code not found. Check your WhatsApp confirmation message.' },
        { status: 404 }
      );
    }

    const record = JSON.parse(raw) as PassRecord;
    if (Date.now() > new Date(record.expiresAt).getTime()) {
      return Response.json(
        { valid: false, error: 'This 6-month Personalised Pass has expired.' },
        { status: 403 }
      );
    }

    const devices = Array.isArray(record.deviceIds) ? record.deviceIds : [];
    const maxDevices = record.maxDevices || 2;
    if (!devices.includes(deviceId)) {
      if (devices.length >= maxDevices) {
        return Response.json(
          {
            valid: false,
            error: `Device limit reached (${maxDevices}/${maxDevices} active devices used).`,
          },
          { status: 403 }
        );
      }
      devices.push(deviceId);
      record.deviceIds = devices;
      await kv.put(`pass:${code}`, JSON.stringify(record));
    }

    return Response.json({
      valid: true,
      code,
      expiresAt: record.expiresAt,
      devicesUsed: devices.length,
      maxDevices,
    });
  } catch {
    return Response.json({ valid: false, error: 'Invalid request payload.' }, { status: 400 });
  }
}
