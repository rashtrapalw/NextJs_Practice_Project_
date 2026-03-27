import React from 'react'
import Image from 'next/image'

const Teams = () => {
  const teamData = [
    { id: 1, name: "John Doe", role: "Frontend Dev", img: "/team1.jpg" },
    { id: 2, name: "Jane Smith", role: "Backend Dev", img: "/team2.jpg" },
    { id: 3, name: "Alex Roy", role: "UI Designer", img: "/team3.jpg" },
    { id: 4, name: "Sara Khan", role: "QA Tester", img: "/team4.jpg" },
    { id: 5, name: "Mike Lee", role: "DevOps", img: "/team5.jpg" },
    { id: 6, name: "Emma Watson", role: "Project Manager", img: "/team6.jpg" },
  ]

  return (
    <div className="p-6">
      
      <h1 className="text-2xl font-bold text-center mb-6">Our Team</h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {teamData.map((member) => (
          <div 
            key={member.id} 
            className="bg-white shadow-lg rounded-xl p-5 text-center hover:shadow-2xl transition"
          >
            
            {/* Image */}
            <div className="w-24 h-24 mx-auto mb-4 relative">
              <Image
                src={member.img}
                alt={member.name}
                fill
                className="rounded-full object-cover"
              />
            </div>

            <h2 className="text-lg font-semibold">{member.name}</h2>
            <p className="text-gray-500">{member.role}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Teams