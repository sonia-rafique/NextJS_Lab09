import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/signin");
  }

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-white text-gray-800 p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-8 md:p-10 animate-[fadeIn_0.6s_ease-in-out]">
        
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 
                       bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Welcome to your Dashboard
        </h1>

        <p className="text-md text-gray-700 leading-relaxed mb-6">
          This dashboard uses secure <span className="font-semibold text-purple-600">server-side protected routes</span>. 
          The <span className="font-semibold">/main</span> and dynamic pages fetch data only on the server and require a valid session before rendering.
        </p>

        <p className="flex items-center text-lg mb-6 tracking-wide text-gray-700 border-l-4 border-purple-500 pl-4">
          <span className="mr-2 text-purple-500">🔒</span>
          This route is protected. Only logged-in users can access this page.
        </p>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-purple-300 to-transparent mb-8"></div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Your Session Details
        </h2>

        <div className="bg-purple-600 border border-gray-700 rounded-xl p-5 shadow-inner overflow-x-auto">
          <pre className="text-sm text-white whitespace-pre-wrap">
            {JSON.stringify(session, null, 2)}
          </pre>
        </div>

      </div>
    </div>
  );
}
