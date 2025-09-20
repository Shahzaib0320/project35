import Image from 'next/image'
import heroImg from '../assets/hero.jpg'

const Home = () => {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-5xl font-extrabold mb-4">Build Fast. Launch Faster.</h2>
        <p className="text-gray-600 mb-6">NextPro helps you create high-performance web apps using modern tech like Next.js, TypeScript & Tailwind CSS.</p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
      <Image
        src={heroImg}
        alt="Hero"
        width={600}
        height={400}
        className="rounded-xl shadow-lg"
      />
    </section>
  )
}

export default Home
