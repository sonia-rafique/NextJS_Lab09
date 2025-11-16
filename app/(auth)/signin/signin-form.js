"use client";
import { signIn } from "next-auth/react";

export default function SigninPage() {
  return (
    // {/* Added p-4 (padding) taake card screen edges se na chipke */}
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white p-4">
      <div
        className="
          bg-white/80 backdrop-blur-xl w-full 
          max-w-sm md:max-w-3xl {/* Mobile par max-width kam, desktop par zyada */}
          rounded-xl md:rounded-3xl {/* Mobile par rounding kam */}
          shadow-[0_25px_70px_rgba(0,0,0,0.15)] overflow-hidden 
          flex flex-col md:flex-row {/* Mobile par column (stack), desktop par row */}
        "
      >
        <div
          // {/* Mobile par w-full, desktop par md:w-1/2 */}
          className="w-full md:w-1/2 flex items-center justify-center p-6 bg-white"
        >
          <img
            src="https://png.pngtree.com/png-vector/20200312/ourmid/pngtree-modern-flat-design-concept-of-ui-ux-design-with-characters-and-png-image_2157891.jpg"
            // {/* Fixed 500px width hata kar w-full kar diya */}
            className="w-full h-auto"
            alt="Login Illustration"
          />
        </div>

        <div
          // {/* Mobile par w-full aur padding kam (p-8), desktop par md:w-1/2 */}
          className="w-full md:w-1/2 p-8 md:px-8 md:py-10 flex flex-col justify-center items-center text-center"
        >
          <h2
            // {/* Mobile par text chota (text-2xl), desktop par text-3xl */}
            className="text-2xl md:text-3xl font-extrabold mb-2 text-purple-600"
          >
            Welcome Back
          </h2>
          <p className="text-purple-600 font-medium mb-4 text-sm">
            🔒 Sign in safely and take full control of your dashboard & content
            management.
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
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                className="w-5 h-5"
              />
              <span className="font-medium">Continue with Google</span>
            </button>

            <button
              onClick={() => signIn("github")}
              className="w-full py-3 rounded-full flex items-center justify-center gap-3
                       shadow-md bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-[1.04]"
            >
              <img
                src="https://www.svgrepo.com/show/512317/github-142.svg"
                className="w-5 h-5"
              />
              <span className="font-medium">Continue with GitHub</span>
            </button>

            <button
              onClick={() => signIn("facebook")}
              className="w-full py-3 rounded-full flex items-center justify-center gap-3
                       shadow-md bg-white hover:bg-gray-100 transition-all duration-200 hover:scale-[1.04]"
            >
              <img
                src="https://www.svgrepo.com/show/452196/facebook-1.svg"
                className="w-5 h-5"
              />
              <span className="font-medium">Continue with Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}