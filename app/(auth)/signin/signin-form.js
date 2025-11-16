"use client";
import { signIn } from "next-auth/react";

export default function SigninPage() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white">
      <div className="bg-white/80 backdrop-blur-xl w-full max-w-3xl rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.15)] overflow-hidden flex">
        
        <div className="w-1/2 flex items-center justify-center p-6 bg-white">
          <img
            src="https://png.pngtree.com/png-vector/20200312/ourmid/pngtree-modern-flat-design-concept-of-ui-ux-design-with-characters-and-png-image_2157891.jpg"
            className="w-[500px] h-auto"
            alt="Login Illustration"
          />
        </div>

        <div className="w-1/2 px-8 py-10 flex flex-col justify-center items-center text-center">
          <h2 className="text-3xl font-extrabold mb-2 text-purple-600">
            Welcome Back
          </h2>
          <p className="text-purple-600 font-medium mb-4 text-sm">
            🔒 Sign in safely and take full control of your dashboard & content management.
          </p>
          <p className="text-gray-500 mb-6 text-sm">
            Choose any social account to continue
          </p>

          <div className="space-y-4 w-full">
            <button
              onClick={() => signIn("google")}
              className="w-full py-3 rounded-full flex items-center justify-center gap-3
              shadow-md bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-[1.04]"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" />
              <span className="font-medium">Continue with Google</span>
            </button>

            <button
              onClick={() => signIn("github")}
              className="w-full py-3 rounded-full flex items-center justify-center gap-3
              shadow-md bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-[1.04]"
            >
              <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5" />
              <span className="font-medium">Continue with GitHub</span>
            </button>

            <button
              onClick={() => signIn("facebook")}
              className="w-full py-3 rounded-full flex items-center justify-center gap-3
              shadow-md bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-[1.04]"
            >
              <img src="https://www.svgrepo.com/show/452196/facebook-1.svg" className="w-5 h-5" />
              <span className="font-medium">Continue with Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
