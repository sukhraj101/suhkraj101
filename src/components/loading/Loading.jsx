import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './loading.module.css';
import './loading.css';

const Loading = ({ onFinish }) => {
  const loadingText = useRef(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        loadingText.current,
        { innerText: 0 },
        {
          innerText: 100,
          duration: 2,
          snap: { innerText: 1 },
          ease: 'power1.inOut',
          onUpdate: () => {
            loadingText.current.innerText = `${Math.round(loadingText.current.innerText)}%`;
          },
          onComplete: () => {
            const text = loadingText.current.innerText;
            const chars = text.split('');

            loadingText.current.innerHTML = chars
              .map((ch, i) => `<span class="char char-${i}">${ch}</span>`)
              .join('');

            const spans = loadingText.current.querySelectorAll('.char');

            gsap.to(spans[0], {
              opacity: 0,
              y: -10,
              duration: 0.8,
              ease: 'power2.out'
            });
            gsap.to(spans[3], {
              opacity: 0,
              y: 10,
              duration: 0.8,
              ease: 'power2.out',
            });

            [spans[1], spans[2]].forEach((span) => {
              const square = document.createElement('div');
              square.classList.add('square__box');
              square.innerHTML = `
                <div class="square__box__line square__box__line--top"></div>
                <div class="square__box__line square__box__line--upper-vertical"></div>
                <div class="square__box__line square__box__line--middle"></div>
                <div class="square__box__line square__box__line--lower-vertical"></div>
                <div class="square__box__line square__box__line--bottom"></div>
              `;
              
              span.appendChild(square);

              gsap.from(square, {
                opacity: 0,
                duration: 0.75,
                ease: 'back.out(1.7)',
                onComplete: () => {
                  const squareLines = square.querySelectorAll('.square__box__line');
                  gsap.to(squareLines[2], {
                    height: 100,
                    duration: 2,
                    ease: 'power2.out',
                    onComplete: () => {
                        gsap.to(loadingText.current, {
                        rotate: 90,
                        scale: 20,
                        duration: 1,
                        ease: 'power2.out',
                            onComplete: () => {
                                gsap.to(loadingText.current, {
                                    opacity: 0,
                                    duration: 1,
                                    ease: 'power2.out',
                                    onComplete: () => {
                                        if (onFinish) onFinish();
                                    }
                                });
                            }
                        });
                    },
                  });
                },
              });
            });    
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.loading__wrapper}>
      <h1 className={styles.loading__text}>
        <span ref={loadingText} className={styles.loading__text__group}>0%</span>
      </h1>
    </div>
  );
};

export default Loading;
