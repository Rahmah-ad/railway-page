import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center h-[calc(100vh-64px)] bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Create an Account</h2>
        <form className="flex flex-col gap-4"
         onSubmit={(e) => {
            e.preventDefault(); 
             setShowRegister(false); 
            navigate("/home"); 
  }}>
          <input
            type="text"
            placeholder="Full Name"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Register
          </button>
        </form>
      </div>
    </div>
  )
}


