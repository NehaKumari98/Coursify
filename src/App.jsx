import Signup from './Signup'
import Appbar from './Appbar'
import Signin from './Signin'
import {BrowserRouter as Router,  Routes , Route} from 'react-router-dom'
import AddCourse from './AddCourse'
import Allcourse from './Allcourse'
import Course from './Course'
import Success from './Success'
import { ThemeProviderWrapper } from "./theme/theme-provider"
import { RecoilRoot } from 'recoil';

function App() {

  return (
    <>
      <ThemeProviderWrapper>
        <RecoilRoot>
          <Router>
            <Appbar /> {/* If you want navbar always visible */}
            <Routes>
              <Route path="/" element={<Allcourse />} />
              <Route path="/login" element={<Signin />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/addcourse" element={<AddCourse />} />
              <Route path="/courses" element={<Allcourse />} />
              <Route path="/course/:courseId" element={<Course />} />
              <Route path="/success" element={<Success />} />
            </Routes>
          </Router>
        </RecoilRoot>
      </ThemeProviderWrapper>
    </>
  );
}

export default App;
