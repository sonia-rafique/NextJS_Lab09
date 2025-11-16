import Link from "next/link";
import { auth } from "@/auth";

export default async function HomePage() {
  const session = await auth();

  const loggedInTitle = `Welcome  ${session?.user?.name || "User"}!`;
  const loggedInParagraph =
    "You are now logged in and can access all protected content. This application demonstrates full server-side authentication using NextAuth.js. All pages validate user sessions on the server using `auth()`.";
  const loggedInImage =
    "https://img.freepik.com/free-vector/computer-users-illustration_1284-59348.jpg?semt=ais_hybrid&w=740&q=80";

  const loggedOutTitle = "Welcome to MyNextApp";
const loggedOutParagraph = (
  <span className="text-gray-700 text-lg leading-relaxed">
    Welcome to <span className="font-semibold text-purple-600">MyNextApp</span>! 
    This application demonstrates full <span className="font-semibold text-purple-600"> server-side authentication </span> 
     using Google, GitHub, and Facebook OAuth providers. 
    All pages are <span className="font-semibold text-purple-600"> protected on the server</span>, 
    meaning access requires a valid session retrieved via <span className="font-semibold text-purple-600">auth()</span>. 
    Explore <span className="font-semibold text-purple-600">protected static and dynamic pages</span>, 
    fetch data securely from public APIs, and experience a fully server-rendered workflow. 
    Sign in to unlock your <span className="font-semibold text-purple-600"> personalized dashboard</span> 
    and manage your content seamlessly.
  </span>
);


  const loggedOutImage =
    "https://jobs.unifiedmentor.com/assets/Login-DqaO6UfM.gif";

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left p-8 md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            {session ? loggedInTitle : loggedOutTitle}
          </h1>

          <p className="text-lg text-gray-700 mb-6">
            {session ? loggedInParagraph : loggedOutParagraph}
          </p>

          <Link
            href={session ? "/dashboard" : "/signin"}
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300"
          >
            {session ? "Go to Dashboard" : "Go to Dashbaord"}
          </Link>
        </div>

        <div className="lg:w-1/2 flex justify-center p-8">
          <img
            src={session ? loggedInImage : loggedOutImage}
            className="w-full max-w-md h-auto object-contain"
            alt="Illustration"
          />
        </div>
      </div>
    </div>
  );
}
