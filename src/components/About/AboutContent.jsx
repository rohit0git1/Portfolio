const AboutContent = ({ contentRef }) => {
  return (
    <div className="max-w-4xl worksans">
      <h1 className="about-content-item text-4xl font-bold text-[#d4ff00] worksans mb-16">
        About Me
      </h1>
      <div
        ref={contentRef}
        className="text-3xl text-[#fffce0] flex flex-col gap-3 font-light"
      >
        <p className="about-content-item block">
          I'm Rohit Rajak, A passionate and curious developer with a strong
          focus on frontend development. I enjoy transforming ideas into
          interactive, responsive, and visually appealing web applications
          using React.js, JavaScript, and Tailwind CSS.
        </p>
        <p className="about-content-item block">
          Beyond coding, what drives me is the challenge of solving problems
          and continuously learning. I've recently started exploring backend
          development, aiming to grow into a well-rounded full-stack developer
          who can build complete, scalable solutions.
        </p>
        <p className="about-content-item block">
          I believe in writing clean code, designing with users in mind, and
          staying adaptable in an ever-evolving tech world. My goal is to keep
          improving every day and contribute to projects that create
          meaningful digital experiences.
        </p>
      </div>
    </div>
  );
};

export default AboutContent;