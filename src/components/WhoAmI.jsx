/* eslint-disable react/no-unescaped-entities */
import HamzaProfile from "../assets/Images/hamzaprofile.jfif";
const WhoAmI = () => {
  return (
    <div
      id="about"
      className=" pt-20 w-full font-Bellota flex flex-col  sm:flex-row-reverse"
    >
      <div className=" flex items-center p-10 sm:w-1/2">
        <img
          src={HamzaProfile}
          alt="hero-image"
          className=" object-contain rounded-full mx-auto "
          height={500}
          width={500}
        />
      </div>
      <div className=" sm:w-1/2 flex flex-col justify-center sm:items-start p-10 sm:p-16 lg:px-32 text-center text-[#141a46]">
        <h1 className=" text-3xl font-bold sm:text-4xl md:text-5xl my-3">
          Who am I?
        </h1>
        <p className="font-light sm:text-start text-lg sm:text-xl md:text-2xl my-2">
          Hi, this is <b className="font-bold">Hamza Abbas</b>, a Jr. Software
          Engineer who loves creating user-friendly web applications. I'm
          skilled in using <b className="font-bold">React Hooks</b> and{" "}
          <b className="font-bold">Redux Toolkit</b> to manage application state
          efficiently. I work with <b className="font-bold">React Query</b> for
          optimized data fetching, <b className="font-bold">Tailwind CSS</b> for
          clean and responsive UI, and <b className="font-bold">React Router</b>{" "}
          to create smooth navigation experiences. I also focus on building
          reusable components and clean architecture to make apps fast and
          scalable. Let’s work together on something awesome.
        </p>
      </div>
    </div>
  );
};

export default WhoAmI;
