export default async function UserDetail({ params }: { params: { id: string } }) {
  // const user = await db.query.users.findFirst({ where: ... });
  return <div className="p-6">User #{params.id} details…</div>;
}
