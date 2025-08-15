import { ArtStationIcon, GithubIcon, LinkedInIcon, UnrealEngineIcon } from "@/components/icons";
import { type LucideIcon } from "lucide-react";

export const aboutContent = `I am a versatile Unreal Engine developer and 3D artist with a passion for creating immersive worlds and interactive experiences. My expertise lies in blending cutting-edge code with artistic vision to build everything from next-gen open-world games to detailed 3D environments. I thrive on solving complex technical challenges and pushing the boundaries of what's possible in real-time graphics.`;

export const portfolioItems = [
  {
    id: 1,
    title: "Project Titan",
    category: "Unreal",
    description: "A next-gen open-world RPG developed with Unreal Engine 5, featuring advanced AI and dynamic weather systems.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "fantasy world",
    link: "#",
  },
  {
    id: 2,
    title: "Cyberpunk Alley",
    category: "Art",
    description: "A detailed 3D environment piece showcasing a moody, neon-lit alleyway. Modeled in Blender, textured in Substance Painter.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "cyberpunk city",
    link: "#",
  },
  {
    id: 3,
    title: "Vehicle Physics System",
    category: "Unreal",
    description: "A custom vehicle physics simulation plugin for Unreal Engine, providing realistic handling and damage models for various car types.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "sports car",
    link: "#",
  },
  {
    id: 4,
    title: "Procedural Foliage",
    category: "Unreal",
    description: "Developed a tool within Unreal Engine for procedurally generating dense and optimized forests based on user-defined rules.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "enchanted forest",
    link: "#",
  },
  {
    id: 5,
    title: "Character Sculpt: The Wanderer",
    category: "Art",
    description: "A high-poly character sculpt of a fantasy wanderer. Created using ZBrush and prepared for game-readiness.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "fantasy character",
    link: "#",
  },
  {
    id: 6,
    title: "Stylized Water Shader",
    category: "Art",
    description: "A flexible and performant stylized water shader for Unreal Engine, inspired by games like Ghibli films and Rime.",
    imageUrl: "https://placehold.co/600x400.png",
    "data-ai-hint": "ocean waves",
    link: "#",
  },
];

export const socialLinks: { name: string; url: string; icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>> }[] = [
    {
        name: 'GitHub',
        url: 'https://github.com',
        icon: GithubIcon,
    },
    {
        name: 'LinkedIn',
        url: 'https://linkedin.com',
        icon: LinkedInIcon,
    },
    {
        name: 'ArtStation',
        url: 'https://artstation.com',
        icon: ArtStationIcon,
    },
    {
        name: 'Unreal Engine Marketplace',
        url: '#',
        icon: UnrealEngineIcon,
    }
];

export const skills = {
    "Programming Languages": ["C++ (Unreal Engine)", "TypeScript", "Python"],
    "Software & Engines": ["Unreal Engine 5", "Blender", "Substance Painter", "ZBrush", "Git"],
    "Specialties": ["Game Logic (Blueprints & C++)", "3D Modeling & Sculpting", "PBR Texturing", "Procedural Content Generation", "Physics Simulation"]
};

export const fortunes = [
    "It's not a bug, it's an undocumented feature.",
    "There are 10 types of people in the world: those who understand binary, and those who don't.",
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "A programmer's wife asks him to go to the store. She says, 'Buy a loaf of bread. If they have eggs, buy a dozen.' The programmer returns with 12 loaves of bread.",
    "Debugging is like being a detective in a crime movie where you are also the murderer.",
    "Talk is cheap. Show me the code. - Linus Torvalds",
    "Don't worry if it doesn't work right. If everything did, you'd be out of a job.",
];

export const characterStats = [
  { name: "Coding", value: 90 },
  { name: "Creativity", value: 85 },
  { name: "Problem Solving", value: 95 },
  { name: "Coffee Intake", value: 100 },
];
