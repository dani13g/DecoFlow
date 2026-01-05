"use client"

import ProjectCard from "@/components/projects/ProjectCard"

interface Project {
  id: string
  title: string
  client: string
  location: string
  progress: number
  status: "in-progress" | "planning" | "finishing"
  statusLabel: string
  imageUrl: string
  teamMembers: string[]
  progressColor: string
}

const projects: Project[] = [
  {
    id: "1",
    title: "דירת גג בתל אביב",
    client: "משפחת כהן",
    location: "רחוב הירקון",
    progress: 65,
    status: "in-progress",
    statusLabel: "בביצוע",
    progressColor: "bg-primary",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAE5KwnbFEbEZyzVp7dl8cGqiZ2tqiVPTJlYHjOhuH6zzGwzFRhD2zvG-AebscE5FdZuV2Qta9u6eeRbfakEev3vMQSS0KRnnN-w6Zod0bD8CG0eP12HnHALgtWJ-ie_hYKqjIdpNu2v5IJLq0s__NgfqQ3bi2SrO9wY8kn3EFtSXXXrR-QuNNzJTqae4RHrg3rrTFxf3nSkQnLiIDsUJ_vMAhhggCBFuQAcDXUOdwugBgANlWpNAYt8isEjKDDjeIj_E7XeSmFH1pV",
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfNQ3wm_MbU5ZtDCFORl11Bx2GI-xTJp1pz_j114PMpRf_RRI_kkjFJN9DPGxtKjXneoFMcw2f0T0FOr9qq8UBVHoOBx6JACBSG2DWiCqDgAqJLOKuQZxLZqvBlW6RPxH9pKTlO_T5xPJIF9anM49cRnGGQ5LwOlonjgtQqZXF5xXjRLYAxe5Hwx433ZrKgUz6M9GER8_PwuuELTXY1Qaeiva56xTQJsgZ5b3IY7Ub24qKkdmk5LebaUIZTlBdqBQeYU1rPje406f6",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGDtPbIkj-Gtr_lBNpMXHzQsY5T81pPpSbCKN7lV3cvk4jh2XUF1lhCZSBZbOzmStTnR3iHicfGmIkb6f9VaM0lWS2TuFXgmsVz8UCdTBJOW47cl_7HV5UHu-Rk3wnKdkzSp90CaBlT0GeIjklpUw0xPFA2uda7V5bUFM0lKBcCXOLKGjFFIRZInjx48zPhP3YRqbeiNJ8JogT8M8qAk3boY9FGRa0J-HHnHXPmAwYJEhRDVtgLBS1JN2O_3fOiZw0_LpdOfHyEIWY",
    ],
  },
  {
    id: "2",
    title: "משרדי הייטק הרצליה",
    client: "חברת נקסט-טק",
    location: "פיתוח",
    progress: 25,
    status: "planning",
    statusLabel: "תכנון",
    progressColor: "bg-blue-400",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEBEp9BOBozsfDn0pVcwAWR_7WD-vR8LpXzj3fBe8qodfU3qYKqvL9t3JjlsXCiu6mj3SrvDoDJFgAOPGbj5ew0LQzfeRubUPv8mZ_hTPOQaOcT8ROV9co79HHOBRxICBLh9C7MmTz74QdtIN-GVptvjonyfnpk0W5rXR-YK0S82F50csfpUL0TR_gfMlfeCiwXj9Km5S1ZVhKq6thb0T3J-Q2tTTporSspsXTZG6Gl3x5QbDcZW636hv2nWhybIOvQOh2tS1inz8x",
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCAB9S5rnlF9mf2yBVUVHacA4eI6f4hR0ctyBvPfjvjyKMVAYrAwd8FdBZChBKrJ7DIgiHJy6bFmkxrVY40mCdQA4rLFMNOeCpscthe00EdtbcKkZ5DjB9QIrU_lNuS0CmA64GxrtNXEBg9f8N-WDksrvjWsFYRw21qS7MaWym9DdhNgKkJb1wTxTmd7et95uKq_p9fFNQmvjBTWhdAnYmUgtCFHMdM_-zs3GdP089ZrZj1efqyODS36IX8acLIGDcPYdA32PiDd1c2",
    ],
  },
  {
    id: "3",
    title: "וילה בקיסריה",
    client: "משפחת אהרוני",
    location: "פרטי",
    progress: 90,
    status: "finishing",
    statusLabel: "גמרים",
    progressColor: "bg-green-500",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCqNqxOKnaff-MQ_wh1g4PeBjHf7Yi3NNxpotv2Sr4uOSUyj_jbTrQYmrkOn80ywNOZOgQ0UMYzS4_wlf6Y4OR6GFgggEZylB17coywTgrcP5W_vxBs_L6h8r2iSt3_JUvd1O-_QIxJWvFlE1yKNHSpUGFoe1emd6-JDLFtorLOJg6W3aU7qthUZQ6FC-YaRE4o7G8ydGULN81po509AeOvAqAK_oASS1aQEBe0E84lzs6KjdFREAfCpdvMnMrnsk_ETGzfEO_kaJKP",
    teamMembers: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCTjwwV8E6MUYLroZnqd7CaYBvUjuyT-cDPU11dRSDZ3NMYLpQ1yghMk3qOZZoASjFploBmHyi3Ee2uASv3cUdUK9iA961RAvI_HkAyWqE7iseTd6__t3JFpuHd3e8SI1Uy2P8lDYss_XetYrUJp2vj7_hEt5nSKA-CHF0Ah4L8Zowt3uHf7qfLXeC8itm-NUfAGgqzKJhrSCksEt9xIuDhyZGdpe24_bFAkP1k4oHyyCHuQOqPhomvKyH7MIjZR_nlJrcIRjxV4peO",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBm_BtzwJiMmwV3E6bEUtfsHVnmxhmNlFJT9zKOgZQiUp_zCs-CdgrXcauBExo3dYbqcfm7IAxdTIB2MFYNC9wrWSDBEStURD-yO_8HrDeh02LEvYiqIGhi-MRYMMCaXCo5zuzVT1SZm7o75TTLJNU_oBmtuvikhIUUu9JQxWrJk7T_JL20gyYVm0lphxfmFQaInOATQW32GsjjJ6JWpxmR7vIZssQdMEa6uGuRkvXMNbrgXWAptDldzeQ2HoCZQO3HRi2fc12Eazgo",
    ],
  },
]

export default function ProjectsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          {...project}
          variant="dashboard"
          showMoreButton={true}
        />
      ))}
    </div>
  )
}

