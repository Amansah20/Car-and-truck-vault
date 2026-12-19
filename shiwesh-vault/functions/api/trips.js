export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      "SELECT * FROM trips ORDER BY createdAt DESC"
    ).all();
    return Response.json(results);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const t = await request.json();
    await env.DB.prepare(
      `INSERT INTO trips (
        id, vehicleNumber, routeFrom, routeTo, tripDate,
        freightAmount, vatApplied, tdsApplied, netIncome,
        paymentMode, advanceAmount,
        fuel, food, bhatta, toll, tax, loading, tire, grease, other, otherNote,
        totalExpense, profit, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        t.id, t.vehicleNumber || "", t.routeFrom, t.routeTo, t.tripDate,
        t.freightAmount || 0, t.vatApplied || 0, t.tdsApplied || 0, t.netIncome || 0,
        t.paymentMode || "Cash", t.advanceAmount || 0,
        t.fuel || 0, t.food || 0, t.bhatta || 0, t.toll || 0, t.tax || 0,
        t.loading || 0, t.tire || 0, t.grease || 0, t.other || 0, t.otherNote || "",
        t.totalExpense || 0, t.profit || 0, t.createdAt || Date.now()
      )
      .run();
    return Response.json(t, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}