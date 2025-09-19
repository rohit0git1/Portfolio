import ScrollFloat from "../../Animations/ScrollFloat";

const Skills = () => {
  return (
    <div className="w-full h-screen bg-black flex items-center">
      <div className="container px-12 py-18">
        <h1 className="text-4xl font-bold text-[#d4ff00] worksans mb-16">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=50%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            Skills
          </ScrollFloat>
        </h1>
        <div className="text-lg text-white max-w-3xl">
          <p className="text-3xl text-[#fffce0] font-light">
            I specialize in frontend development with React, JavaScript, and modern CSS frameworks. 
            My skills include creating responsive, accessible, and performant web applications with 
            a focus on user experience and clean code practices.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Skills;