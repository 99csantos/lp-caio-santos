export type LeadPayload = {
  name: string;
  phone: string;
  email?: string;
  business?: string;
  source?: string;
  page?: string;
};

type KommoConfig = {
  subdomain: string;
  accessToken: string;
  pipelineId?: number;
  statusId?: number;
  responsibleUserId?: number;
};

function getConfig(): KommoConfig | null {
  const subdomain = process.env.KOMMO_SUBDOMAIN;
  const accessToken = process.env.KOMMO_ACCESS_TOKEN;
  if (!subdomain || !accessToken) return null;

  return {
    subdomain,
    accessToken,
    pipelineId: process.env.KOMMO_PIPELINE_ID ? Number(process.env.KOMMO_PIPELINE_ID) : undefined,
    statusId: process.env.KOMMO_STATUS_ID ? Number(process.env.KOMMO_STATUS_ID) : undefined,
    responsibleUserId: process.env.KOMMO_RESPONSIBLE_USER_ID
      ? Number(process.env.KOMMO_RESPONSIBLE_USER_ID)
      : undefined,
  };
}

async function kommoFetch(config: KommoConfig, path: string, init: RequestInit) {
  const res = await fetch(`https://${config.subdomain}.kommo.com${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.accessToken}`,
      ...init.headers,
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Kommo API ${path} respondeu ${res.status}: ${body}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

/**
 * Envia o lead para o Kommo. Sem KOMMO_SUBDOMAIN/KOMMO_ACCESS_TOKEN configurados,
 * roda em modo "stub": apenas loga no servidor, pra não travar o formulário
 * enquanto a integração ainda não foi criada no Kommo.
 */
export async function sendLeadToKommo(payload: LeadPayload): Promise<{ mode: "kommo" | "stub" }> {
  const config = getConfig();

  if (!config) {
    console.log("[lead:stub] KOMMO_SUBDOMAIN/KOMMO_ACCESS_TOKEN não configurados. Lead recebido:", payload);
    return { mode: "stub" };
  }

  const contactRes = await kommoFetch(config, "/api/v4/contacts", {
    method: "POST",
    body: JSON.stringify([
      {
        name: payload.name,
        custom_fields_values: [
          {
            field_code: "PHONE",
            values: [{ value: payload.phone, enum_code: "WORK" }],
          },
          ...(payload.email
            ? [
                {
                  field_code: "EMAIL",
                  values: [{ value: payload.email, enum_code: "WORK" }],
                },
              ]
            : []),
        ],
      },
    ]),
  });

  const contactId = contactRes?._embedded?.contacts?.[0]?.id;

  const leadBody: Record<string, unknown> = {
    name: `${payload.name} — ${payload.source ?? "site"}`,
    ...(config.pipelineId ? { pipeline_id: config.pipelineId } : {}),
    ...(config.statusId ? { status_id: config.statusId } : {}),
    ...(config.responsibleUserId ? { responsible_user_id: config.responsibleUserId } : {}),
    ...(contactId ? { _embedded: { contacts: [{ id: contactId }] } } : {}),
  };

  const leadRes = await kommoFetch(config, "/api/v4/leads", {
    method: "POST",
    body: JSON.stringify([leadBody]),
  });

  const leadId = leadRes?._embedded?.leads?.[0]?.id;

  if (leadId) {
    const noteLines = [
      `WhatsApp: ${payload.phone}`,
      payload.email ? `E-mail: ${payload.email}` : null,
      payload.business ? `Sobre o negócio: ${payload.business}` : null,
      payload.source ? `Origem (CTA): ${payload.source}` : null,
      payload.page ? `Página: ${payload.page}` : null,
    ].filter(Boolean);

    await kommoFetch(config, `/api/v4/leads/${leadId}/notes`, {
      method: "POST",
      body: JSON.stringify([
        {
          note_type: "common",
          params: { text: noteLines.join("\n") },
        },
      ]),
    });
  }

  return { mode: "kommo" };
}
