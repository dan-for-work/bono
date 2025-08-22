import MainSection from "./sections/MainSection";
import RunningLineSection from "./sections/RunningLineSection";
import CardSection from "./sections/CardSection";
import AppSection from "./sections/AppSection";
import CardsSection from "./sections/CardsSection";
import FAQsSection from "./sections/FAQsSection";
import FooterSection from "./sections/FooterSection";

function App() {
  return (
    <>
      {/* Главная секция */}
      <MainSection />

      <RunningLineSection />

      <CardSection />

      <AppSection />

      <CardsSection />

      <FAQsSection />

      <FooterSection />
    </>
  );
}

export default App;
