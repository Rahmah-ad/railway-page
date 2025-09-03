import Login from "./Login"

export default function Home() {
  return (
    <div
      className="flex items-center justify-between h-[calc(100vh-64px)] px-12 text-white bg-cover bg-center bg-black/60 bg-blend-overlay"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/159148/regional-train-rail-cars-platform-deutsche-bahn-159148.jpeg')",
      }}
    >
      {/* Left Greeting */}
      <div className="max-w-lg">
        <h2 className="font-inter text-4xl font-bold mb-4">
          Welcome to Railway Express 
        </h2>
        <p className="font-inter text-lg">
          Book your tickets quickly and easily with our secure reservation system. Skip the queues, and enjoy a fast, reliable and hassle-free booking experience — all from the comfort of your device.
        </p>
      </div>
      <Login />
    </div>
  )
}

