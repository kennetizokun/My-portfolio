import Typewriter from "typewriter-effect"

export default function AnimatedIntro() {
  return (
    <div className="text-gray-400 text-lg sm:text-2xl h-30 text-center font-medium px-8"> Passionate About
    <span className="text-indigo-400 font-bold">
      <Typewriter options={{
        strings: [
              "Frontend Development",
              "Building Responsive Web Apps",
              "Creating Great User Experiences",
              "React & Next.js",
              "Solving Problems With Code",
              "Learning New Technologies",
            ],
            autoStart:true,
            loop:true,
            delay: 75,
            deleteSpeed:75,
            wrapperClassName: "inline-block py-2"
      }}/>
    </span>
    </div>
  )
}
