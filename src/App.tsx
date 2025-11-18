import { useTranslation } from "react-i18next";
// import i18next from "@/data/localization";
import Home from "@/ui/modules/home/Home";
const App = () => {
  const { t } = useTranslation();

  return (
    <div>
      <Home />
      <h1>{t("welcome")}</h1>
    </div>
  );
};

export default App;
