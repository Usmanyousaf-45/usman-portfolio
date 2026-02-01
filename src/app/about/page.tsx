import Image from "next/image"

const About = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-8 py-20 bg-gray-900 text-gray-200 overflow-hidden">
      
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ff6ec7,#4facfe,#00f2fe)] animate-gradient-x"></div>

      {/* Glass Effect Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-2xl"></div>

      {/* Floating Blobs */}
      <div className="absolute top-0 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl animate-bounce"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-4xl mx-auto text-center md:text-left space-y-8">
        <h2 className="text-5xl font-extrabold text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.7)] animate-fade-in">
          About Me
        </h2>

        <p className="text-lg md:text-xl leading-relaxed animate-fade-in delay-200">
          I am a passionate <span className="text-pink-400 font-semibold">Web Developer</span> and 
          <span className="text-cyan-300 font-semibold"> Automation Specialist</span> with expertise in 
          <span className="font-bold"> Next.js, TypeScript, React, Tailwind CSS</span>, and 
          <span className="font-bold"> n8n workflows</span>.
        </p>

        <p className="text-lg md:text-xl leading-relaxed animate-fade-in delay-400">
          I design and implement **intelligent workflows** that save time, automate repetitive tasks, 
          and streamline business processes. My goal is to build **fast, scalable, and modern experiences** 
          while keeping code clean and maintainable.
        </p>

        {/* Optional Skills Section */}
        <div className="mt-6 animate-fade-in delay-600">
          <h3 className="text-2xl font-semibold text-white mb-4">Skills & Tools</h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-300">
            <li>Next.js (App Router)</li>
            <li>TypeScript & JavaScript</li>
            <li>Tailwind CSS</li>
            <li>React</li>
            <li>n8n Automation</li>
            <li>REST APIs</li>
            <li>Git & GitHub</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
