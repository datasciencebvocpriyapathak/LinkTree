"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter()
  const [text, setText] = useState("")

  
  const createTree = () => { 
    
    router.push(`/generate?handle=${text}`)
  }
  return (
    <>
   <section className="w-full bg-lime-400">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-green-900 leading-tight">
            A link in bio built for you.
          </h1>

          <p className="mt-6 text-lg text-green-900 max-w-xl">
            Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>

          {/* INPUT + BUTTON */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <input
            value={text}
             onChange={(e)=> setText(e.target.value)}
              type="text"
              placeholder="Enter Your Handle"
              className="px-5 py-4 rounded-xl w-full sm:w-72 outline-none text-gray-700 border border-pink-400"
            />

            <button onClick={()=> createTree()} className="px-8 py-4 bg-green-900 text-white rounded-full font-semibold hover:bg-green-800 transition">
              Get started for free
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src="/home.png"  //
            alt="hero"
            className="rounded-3xl w-full max-w-md md:max-w-lg object-cover"
          />
        </div>

      </div>
    </section>
  
    </>
  );
}