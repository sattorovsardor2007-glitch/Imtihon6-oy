import { useState } from "react";
import Companypage from "./Companents/Companypage/Companypage";
import { Route, Routes } from "react-router-dom";
import Career from "./Companents/Careerpage/Career";
import Blogpage from "./Companents/Blogpage/Blogpage";
import Teamtemplatepage1 from "./Companents/Teamtemplatepage1/Teamtemplatepage1";
import Teamtemplatepage2 from "./Companents/Teamtemplatepage2/Teamtemplatepage2";
import Teamtemplatepage3 from "./Companents/Teamtemppage3/Teamtemplatepage3";
import Teamtemplatepage4 from "./Companents/Teamtemppage4/Teamtemplatepage4";
import Teamtemplatepage5 from "./Companents/Teamtemppage5/Teamtemplatepage5";
import Teamtemplatepage6 from "./Companents/Teamtemppage6/Teamtemplatepage6";
import Teamtemplatepage7 from "./Companents/Teamtemppage7/Teamtemplatepage7";
import Teamtemplatepage8 from "./Companents/Teamtemppage8/Teamtemplatepage8";
import Privacypolicy from "./Companents/Privacypolicy/Privacypolicy";
import Careerinner1 from "./Companents/Careerinner1/Careerinner1";
import Careerinner2 from "./Companents/Careerinner2/Careerinner2";
import Careerinner3 from "./Companents/Careerinner3/Careerinner3";
import Careerinner4 from "./Companents/Careerinner4/Careerinner4";
import Careerinner5 from "./Companents/Careerinner5/Careerinner5";
import Careerinner6 from "./Companents/Careerinner6/Careerinner6";
import Careerinner7 from "./Companents/Careerinner7/Careerinner7";
import Careerinner8 from "./Companents/Careerinner8/Careerinner8";
import Careerinner9 from "./Companents/Careerinner9/Careerinner9";
import Bloginnerpage from "./Companents/Bloginnerpage/Bloginnerpage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Companypage />} />
      <Route path="/career" element={<Career />} />
      <Route path="/blog" element={<Blogpage />} />
      <Route path="/teamtemplate1" element={<Teamtemplatepage1 />} />
      <Route path="/teamtemplate2" element={<Teamtemplatepage2 />} />
      <Route path="/teamtemplate3" element={<Teamtemplatepage3 />} />
      <Route path="/teamtemplate4" element={<Teamtemplatepage4 />} />
      <Route path="/teamtemplate5" element={<Teamtemplatepage5 />} />
      <Route path="/teamtemplate6" element={<Teamtemplatepage6 />} />
      <Route path="/teamtemplate7" element={<Teamtemplatepage7 />} />
      <Route path="/teamtemplate8" element={<Teamtemplatepage8 />} />
      <Route path="/privacypolicy" element={<Privacypolicy />} />
      <Route path="/fullstack" element={<Careerinner1 />} />
      <Route path="/testing" element={<Careerinner2 />} />
      <Route path="/hrmanager" element={<Careerinner3 />} />
      <Route path="/productdesigner" element={<Careerinner4 />} />
      <Route path="/wordpressdeveloper" element={<Careerinner5 />} />
      <Route path="/jrqatester" element={<Careerinner6 />} />
      <Route path="/srdesigner" element={<Careerinner7 />} />
      <Route path="/socialmediamanager" element={<Careerinner8 />} />
      <Route path="/golangdeveloper" element={<Careerinner9 />} />
      <Route path="/bloginner" element={<Bloginnerpage />} />
    </Routes>
  );
}

export default App;
