import Header from "@/components/Header";
import SpecialityMenu from "@/components/SpecialityMenu";
import TopDoctors from "@/components/TopDoctors";
import HowItWorks from "@/components/HowItWorks";
import Banner from "@/components/Banner";

export default function HomePage() {
  return (
    <>
      <Header />
      <SpecialityMenu />
      <TopDoctors />
      <HowItWorks />
      <Banner />
    </>
  );
}
