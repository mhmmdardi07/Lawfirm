import LawFirmHero from "./components/LawFirmHero";
import LawFirmAbout from "./components/LawFirmAbout";
import LawFirmLayanan from "./components/LawFirmLayanan";
import LawFirmCulture from "./components/LawFirmBiodata";
import LawFirmTeam from "./components/LawFirmTeam";
import { WhatsAppButton } from "./components/WhatsAppButton";
import Lawfirmthankyou from "./components/Lafirmthankyou";
import LawFirmLocation from "./components/LawFirmLocation";
import LawFirmCasestudies from "./components/LawFirmcasestudies";

function App() {
  return (
    <>
      <LawFirmHero />
      <LawFirmAbout />
      <LawFirmLayanan />
      <LawFirmCulture/>
      <LawFirmTeam/>
      <LawFirmCasestudies/>
      <LawFirmLocation/>
      <Lawfirmthankyou/>
      <WhatsAppButton/>
    </>
  );
}

export default App;