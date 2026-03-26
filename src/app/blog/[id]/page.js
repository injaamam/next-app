export default async function BlogPostPage({ params }) {
  const { id } = await params;
  return <main>Blog Post ID: {id}</main>;
}
