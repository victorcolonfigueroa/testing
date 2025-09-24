
import React from 'react'

// array of items
const instructors = [
  {
    id: 1,
    img: "VictorL.jpg",
    name: "Victor L.",
    title: "Assistente instructor",
    info: "anything"
  },
  {
    id: 2,
    img: "VictorF.jpg",
    name: "Victor F.",
    title: "Instructor Principal",
    info: "algo"

  }
]

export default function InstructorCard({ instructor }) {
  return (
    
    <div className="card-container">
      <div className='flex flex-col lg:flex-row gap-12 p-4'>
        {/* mapping the values of the array */}
        {instructors.map((instructor) => (
          <div key={instructor.id} className='p-2 bg-slate-600 border rounded-md flex flex-col items-center-safe justify-center'>
            <img src={instructor.img} className='h-[50dvh] w-[20dvw]'/>
            <h2>{instructor.name}</h2>
            <h3>{instructor.title}</h3>
            <p>{instructor.info}</p>
          </div>
        ))}
      </div>

    </div>


  )
}
