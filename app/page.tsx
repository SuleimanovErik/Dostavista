import { CalculationPrice } from "./components/calculationPrice";
import Summary from "./components/Summary";
import { MapInfoMenu } from "./components/MapSection";
import { TotalModal } from "./components/TotalModal";
import { Title } from "@/app/components/Title";

export default function Page() {
  return (
    <>
      <Title />
      <main className="min-h-screen bg-[#f4f4f4] py-10 px-4 flex flex-col text-[#333c4e] items-center space-y-6 justify-center">
        <CalculationPrice />
        <MapInfoMenu />
        <Summary />
        <TotalModal />
      </main>
    </>
  );
}