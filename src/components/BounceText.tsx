import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const BounceText = ({ text }: { text: string }) => {
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const bounceAnim = useRef<GSAPTween | null>(null);

  // Start the bouncing animation
  useGSAP(() => {
    if (textRef.current) {
      bounceAnim.current = gsap.to(textRef.current, {
        y: -30,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }
  }, []);

  // Click handler: stop bouncing, float up and fade out
  const handleClick = () => {
    if (bounceAnim.current) {
      bounceAnim.current.kill(); // stop the bounce
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        y: -100,
        opacity: 0,
        rotationY: 360, 
        duration: 1.5,
        ease: "power2.out",
      });
    }
  };

  return (
    <h2
      ref={textRef}
      className="text-3xl font-bold text-center mt-8 cursor-pointer"
      onClick={handleClick}
    >
      {text}
    </h2>
  );
};

export default BounceText;
