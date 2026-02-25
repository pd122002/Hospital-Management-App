import {requireAuth} from "@/middleware/auth";
import {redirect} from "next/navigation";
export default async function layout({children}) {

    const {authenticated,user} =await requireAuth();
  if(authenticated){
   return (user.role==='admin'?redirect('/admin'):redirect('/'));
  }
  
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-sky-50 to-indigo-100">
      {/* Left Section - Image with tagline */}
      <div className="hidden lg:flex w-1/2 items-center justify-center relative">
        <img
          src="/images/eyecare"
          fill="true"
          className="object-cover"
          alt="EyeCare"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-indigo-600/40" />

        {/* Tagline */}
        <div className="absolute bottom-16 left-12 text-white max-w-md">
          <h2 className="text-4xl font-bold drop-shadow-lg">Manglam EyeCare</h2>
          <p className="mt-3 text-lg text-gray-100 leading-relaxed drop-shadow">
            “Clear Vision, Better Life” — trusted eye care for your family’s
            healthy future.
          </p>
        </div>
      </div>

      {/* Right Section - Login */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 lg:px-12">
        <div className="w-full max-w-md bg-white/30 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20">
          {/* Clinic Branding */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-semibold text-gray-900 drop-shadow-sm">
              Welcome Back
            </h1>
            <p className="text-sm text-gray-700 mt-1">
              Log in to continue to Manglam EyeCare
            </p>
          </div>

          {/* Client Form */}
          {children}
        </div>
      </div>
    </div>
  )
}
