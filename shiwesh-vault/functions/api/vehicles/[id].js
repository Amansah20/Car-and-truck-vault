export async function onRequestDelete({ params, env }) {
  try {
    await env.DB.prepare("DELETE FROM vehicles WHERE id = ?")
      .bind(params.id)
      .run();
    return Response.json({ deleted: true, id: params.id });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
