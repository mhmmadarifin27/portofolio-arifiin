import Breakline from "@/common/components/elements/Breakline";

import Introduction from "./Introduction";
import SkillList from "./SkillList";

const Home = () => {
  return (
    <>
      <div className="hidden lg:block">
        <Introduction />
        <Breakline className="my-8" />
      </div>
      <SkillList />
    </>
  );
};

export default Home;
