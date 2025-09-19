import ScrollFloat from "../../Animations/ScrollFloat";

const Contact = () => {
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
            Contact
          </ScrollFloat>
        </h1>
        <div className="text-lg text-white max-w-3xl">
          <p className="text-3xl text-[#fffce0] font-light mb-8">
            I'm always open to discussing new opportunities, creative projects, or potential collaborations.
          </p>
          <div className="text-2xl text-[#d4ff00] space-y-4">
            <p>Email: <a href="mailto:your.email@example.com" className="hover:underline">your.email@example.com</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/yourprofile" className="hover:underline">linkedin.com/in/yourprofile</a></p>
            <p>GitHub: <a href="https://github.com/yourusername" className="hover:underline">github.com/yourusername</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;