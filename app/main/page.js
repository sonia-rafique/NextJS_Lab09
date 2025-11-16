import { auth } from "@/auth";
import { redirect } from "next/navigation";

async function getApiData() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

export default async function MainPage() {
  const session = await auth();
  if (!session) redirect("/signin");

  const data = await getApiData();

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-purple-50 text-gray-800 p-6 md:p-10 flex flex-col items-center">
      <div className="w-full max-w-4xl mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2
                       bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text">
          Static Server Page (/main)
        </h1>
        <p className="text-md text-gray-700">
          Welcome, <span className="font-semibold text-purple-600">{session.user.email}</span>! 
          You can access this page because you are logged in.
        </p>
      </div>

      <div className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-purple-300 to-transparent mb-6"></div>

      <div className="w-full max-w-4xl grid gap-6 md:grid-cols-1">
        {data.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 hover:scale-[1.02] transition-transform duration-200 flex flex-col">
            <div className="flex items-center mb-2">
              <span className="text-purple-500 mr-2">📄</span>
              <h2 className="text-xl font-bold text-purple-700">{post.title}</h2>
            </div>

            <p className="text-gray-700 mb-2">{post.body}</p>

            <span className="text-sm text-gray-400 bg-gray-100 px-2 py-1 rounded-full self-start">
              Post ID: {post.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
