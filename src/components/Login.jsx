import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function LoginBox() {
  const [showRegister, setShowRegister] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // (for now, no real validation, just redirect)
    if (email && password) {
      navigate("/home");
    } else {
      alert("Please enter email and password");
    }
  };


  return (
    <>
      {/* Login Box */}
      <div className="backdrop-blur-md bg-white/30 text-black rounded-2xl shadow-lg p-12 w-80 ml-10">
        <h3 className="text-white font-inter text-xl font-semibold mb-4 text-center">
          Login
        </h3>
        
        <form className="flex flex-col gap-4" onSubmit={(e) => {
            e.preventDefault(); 
            navigate("/home"); // ✅ go to HomePage
  }}
>
          <input
            type="email"
            placeholder="Email"
            
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            
            className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
          <p className="text-sm text-center text-white">
            Don’t have an account?{" "}
            <button
              type="button"
              onClick={() => setShowRegister(true)}
              className="text-blue-300 hover:underline"
            >
              Register
            </button>
          </p>
        </form>
      </div>

      
      {showRegister && (
        <div className=" fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-lg p-10 w-96 relative backdrop-blur-md bg-white/30">
            <button
              onClick={() => setShowRegister(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center text-white">Create an Account</h2>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="px-4 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="px-4 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Password"
                className="px-4 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="px-4 py-2 border text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Register
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
