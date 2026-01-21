import HeadphoneScroll from "./components/HeadphoneScroll";
import BentoGrid from "./components/BentoGrid";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section with negative margin to pull under fixed header if needed, 
           but Layout adds pt-20. 
           However, HeadphoneScroll is a full screen sticky experience. 
           We might want it to start at top:0.
           Let's negate the pt-20 from layout for the home page specifically using a class or just handling it here.
           Actually, the Layout pt-20 is good for content pages, but for Home Scrollytelling, we want it top 0.
           I will override the padding with a negative margin here.
       */}
      <div className="-mt-20">
        <HeadphoneScroll />
        <BentoGrid />
      </div>
    </div>
  );
}
