import Header from "./components/Header.jsx";
import SkillList from "./components/SkillList.jsx";
import ProjectList from "./components/ProjectList.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";

const skills = ["HTML", "CSS", "JavaScript", "React"];

const projects = [
  { title: "تطبيق طقس", url: "https://github.com/WatchNCode/watch-and-code/tree/main/01-weather-app" },
  { title: "لعبة X-O", url: "https://github.com/WatchNCode/watch-and-code/tree/main/02-xo-game" },
  { title: "تطبيق مصروفات", url: "https://github.com/WatchNCode/watch-and-code/tree/main/04-expenses-app" },
];

function App() {
  return (
    <>
      <Header name="أحمد" />
      <SkillList skills={skills} />
      <ProjectList projects={projects} />
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
