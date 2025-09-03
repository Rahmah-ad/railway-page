export default function Navbar() {
  return (
    <nav className="font-montserrat flex justify-between items-center px-8 py-4 bg-white text-black">
      <h1 className="text-xl font-bold">Railway Express</h1>
      <ul className="flex gap-6">
        <li>
          <a href="#" className="hover:text-red-300">Home</a>
        </li>
        <li>
          <a href="#" className="hover:text-red-300">Admin</a>
        </li>
        <li>
          <a href="#" className="hover:text-red-300">Contact Us</a>
        </li>
      </ul>
    </nav>
  )
}


