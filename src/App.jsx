import React, { useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Loading from './components/loading/Loading';
import { Navbar } from './components/navbar/Navbar';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  // useGSAP(() => {
  //   gsap.fromTo(
  //       'main',
  //       { opacity: 0 },
  //       {
  //         opacity: 1,
  //         duration: 2,
  //         ease: 'power1.inOut',
  //       }
  //   )
  // });

  return (
    <>
      {isLoading && <Loading onFinish={() => setIsLoading(false)} />}
      <Navbar />
      <main>
        <section id="hero__section">
          <div className="container">
            <div className="hero__content">
              <h1>Lorem ipsum dolor sit amet.</h1>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id quia quos consequuntur ducimus earum aperiam rem unde a. Modi.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default App;
