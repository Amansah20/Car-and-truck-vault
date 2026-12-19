export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      "SELECT * FROM vehicles ORDER BY createdAt DESC"
    ).all();
    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const v = await request.json();
    await env.DB.prepare(
      `INSERT INTO vehicles (
        id, type, number, model, licenseDate, serviceDate, addedBy, notes, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        v.id, v.type, v.number, v.model,
        v.licenseDate, v.serviceDate, v.addedBy,
        v.notes || "", v.createdAt || Date.now()
      )
      .run();
    return Response.json(v, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}