export default async function PostDetail({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Post Detail Page for ID: {id}</h1>
    </div>
  );
}