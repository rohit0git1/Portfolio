import SplineAnimation from './SplineAnimation';
import Stair from '../Animations/stair';

const Home = () => {
  

  return (
    <>
    <div className="relative min-h-screen overflow-hidden">
      {/* Spline Animation Background */}
      <div className="absolute inset-0 z-0">
        <SplineAnimation />
      </div>
      
      {/* Stair Animation Container - contained within Home section */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <Stair/>
      </div>

        {/* Content Container */}
        <div className="home-content relative z-20 flex flex-col items-center justify-center min-h-screen p-4 pointer-events-none opacity-0">
        <h1 className='text-xl font-bold pointer-events-auto'>Rohit Rajak</h1>
      </div>
    </div>
    </>
  );
};


export default Home;