import { auth } from "@/auth";
import { redirect } from "next/navigation";

async function getPostById(id) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`Failed to fetch post. Status: ${res.status}`);
      throw new Error(`Failed to fetch post. Status: ${res.status}`);
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function PostPage({ params }) {
  const { id } = params;

  const session = await auth();
  if (!session) redirect("/signin");

  const post = await getPostById(id);

  const containerClass =
    "min-h-[calc(100vh-5rem)] bg-purple-50 p-4 md:p-8 flex justify-center";
  const cardClass =
    "w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 md:p-10";

  if (!post) {
    return (
      <div className={containerClass}>
        <div className={cardClass}>
          <h1 className="text-2xl font-bold text-red-600">Failed to Fetch Post</h1>
          <p className="text-gray-600 mt-2">
            Could not retrieve data for Post ID: {id}. Please try a different ID or check the console.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <div className={cardClass}>
        <span className="inline-block bg-purple-100 text-purple-700 text-sm font-medium px-3 py-1 rounded-full mb-4">
          Post ID: {post.id} (User ID: {post.userId})
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 capitalize mb-4">
          {post.title}
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">{post.body}</p>
      </div>
    </div>
  );
}
