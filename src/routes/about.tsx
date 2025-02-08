import { Title } from "@solidjs/meta";
import image from "/images/IMAG0297.jpg"; // Adjust your image path

export default function About() {
  const skills = [
    { name: "TypeScript", icon: "🚀" },
    { name: "SolidJS", icon: "🦄" },
    { name: "Tailwind", icon: "🎨" },
    { name: "Full-Stack", icon: "💻" },
  ];

  return (
    <div>
        <Title>About Me</Title>
        
        {/* Main Content Container */}
        <div class="mx-auto ">
          {/* Profile Section */}
          <div class="flex flex-col lg:flex-row items-center gap-12 mb-20">
            {/* Image with depth effect */}
            <div class="relative group flex-shrink-0">
              <div class="absolute -inset-2 bg-stone-800/50 blur-lg rounded-full" />
              <img 
                src={image} 
                alt="Profile Picture" 
                class="relative w-64 h-64 rounded-full object-cover border-4 border-stone-800 
                       transform transition-transform duration-300 hover:rotate-3"
              />
            </div>
  
            {/* Text Content */}
            <div class="space-y-6 text-beige">
              <h1 class="text-4xl font-serif bg-gradient-to-r from-stone-400 to-stone-700 bg-clip-text text-transparent">
                About Me
              </h1>
              <p class="text-lg leading-relaxed">
                I'm a passionate developer with a love for crafting beautiful, 
                performant web experiences. With a foundation in modern technologies 
                like TypeScript and SolidJS, I specialize in creating applications 
                that are both efficient and delightful to use.
              </p>
              <p class="text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring nature, experimenting 
                with new recipes in the kitchen, or diving into the latest tech articles. 
                I believe in continuous learning and sharing knowledge with the community.
              </p>
            </div>
          </div>
  
          {/* Skills Grid */}
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => (
              <div class="p-6 bg-stone-800/50 backdrop-blur-sm rounded-xl border border-stone-900/50 
                         hover:bg-stone-800/50 transition-all duration-300 hover:-translate-y-1">
                <div class="text-3xl mb-3">{skill.icon}</div>
                <h3 class="text-xl font-semibold text-beige-400">{skill.name}</h3>
                <p class="text-beige-200">Lorem ipsum dolor sit amet consectetur</p>
              </div>
            ))}
          </div>
          </div>
          </div>
  );
}
