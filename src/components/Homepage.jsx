import React, { useState } from "react";


export default function Homepage() {
    
  return (
    <div className="h-screen bg-[url('https://images.pexels.com/photos/159148/regional-train-rail-cars-platform-deutsche-bahn-159148.jpeg')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 flex flex-col h-full">
        <nav className="flex font-montserrat justify-between items-center px-10 py-6 text-white">
          <h1 className="text-xl font-montserrat font-bold">Railway Express Booking</h1>
          <ul className="flex gap-6">
            <li className="hover:text-blue-400 cursor-pointer text-sm">Home</li>
            <li className="hover:text-blue-400 cursor-pointer text-sm">Book Tickets</li>
            <li className="hover:text-blue-400 cursor-pointer text-sm">Destinations</li>
          </ul>
        </nav>
        <div className="flex flex-grow">
          <div className="w-56 font-inter bg-white/20 backdrop-blur-md p-8 text-white rounded-tr-3xl rounded-br-3xl shadow-lg">
            <div className="flex flex-col items-center">
              <img 
                src="https://via.placeholder.com/100" 
                 
                className="w-24 h-24 rounded-full mb-4 border-2 border-white"
              />
              <h2 className="text-xl font-semibold">John Doe</h2>
              <p className="text-sm mb-6">johndoe@email.com</p>
              
              {/* Quick links */}
              <button className="bg-blue-600 text-sm px-2 py-1 rounded-lg mb-3 w-full hover:bg-blue-700">
                My Trips
              </button>
              <button className="bg-blue-600 text-sm px-2 py-1  rounded-lg mb-3 w-full hover:bg-blue-700">
                Edit Profile
              </button>
              <button className="bg-red-600 text-sm  px-2 py-1  rounded-lg w-full hover:bg-red-700">
                Logout
              </button>
            </div>
          </div>

          {/* Right: Placeholder for booking system */}
          <div className="flex-1 flex items-center justify-end p-10">
            <div className="bg-white/30 backdrop-blur-md rounded-xl shadow-lg w-full max-w-xl p-6">
              {/* Trip type */}
              <div className="flex justify-around mb-4">
                <button className="px-3 py-2 rounded-lg bg-blue-600 text-white">One Way</button>
                <button className="px-3 py-2 rounded-lg bg-green-500 text-white">Return</button>
                
              </div>

              {/* Input fields */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input 
                  type="text" 
                  placeholder="From" 
                  className="p-2 border rounded-lg w-full text-black"
                />
                <input 
                  type="text" 
                  placeholder="To" 
                  className="p-2 border rounded-lg w-full text-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <input 
                  type="date" 
                  className="p-2 border rounded-lg w-full text-black"
                />
                <input 
                  type="time" 
                  className="p-2 border rounded-lg w-full text-black"
                />
              </div>

              {/* Passengers */}
              <div className="mb-4">
                <input 
                  type="number" 
                  placeholder="Passengers" 
                  className="p-2 border rounded-lg w-full text-black"
                />
              </div>

              {/* Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
                Search Tickets
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}