"use client"

import Link from "next/link"
import Image from "next/image"
import { useRef, useEffect, useState } from "react"
import emailjs from "@emailjs/browser"
import { ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { products } from "@/data/products"

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.isFeatured)
  const emailRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)

  // ✅ Initialize with YOUR NEW Public Key
  useEffect(() => {
    emailjs.init("kTGNa37D-LNDlAw-u")
    console.log("✅ EmailJS initialized with new key!")
  }, [])

  const sendNewsletter = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const email = emailRef.current?.value?.trim()
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email!")
      setLoading(false)
      return
    }

    try {
      console.log("🚀 Sending:", { email })

      const result = await emailjs.send(
        "service_sc9j79m",           // ← Your Service ID
        "template_kavzccy",          // ← Your Template ID
        {
          user_email: email          // ← Template variable
        }
      )

      console.log("✅ SUCCESS:", result)
      alert("🎉 Subscription successful! Check your inbox.")
      if (emailRef.current) emailRef.current.value = ""
    } catch (error: any) {
      console.error("❌ Error:", error)
      if (error.status === 400) {
        alert("⚠️ Check Service/Template IDs in EmailJS dashboard")
      } else if (error.status === 401) {
        alert("⚠️ Public Key issue. Regenerate in Account → API Keys")
      } else {
        alert(`❌ ${error.text || error.message || "Unknown error"}`)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-20 text-center text-primary-foreground md:px-16">
              <div className="relative z-10 mx-auto max-w-3xl space-y-8">
                <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
                  Ready to Upgrade?
                </h2>

                <p className="text-xl opacity-90">
                  Join our newsletter and get 15% off your first order.
                </p>

                <form
                  onSubmit={sendNewsletter}
                  className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row"
                >
                  <input
                    ref={emailRef}
                    type="email"
                    required
                    placeholder="Enter your email"
                    disabled={loading}
                    className="h-14 flex-1 rounded-xl border-none bg-white/90 px-6 text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="h-14 bg-black px-8 font-bold text-white hover:bg-slate-800 disabled:bg-slate-400"
                  >
                    {loading ? "Sending..." : "Subscribe"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
