import GeneralInfo from "./GeneralInfo";
import Education from "./Education";
import Experience from "./Experience";

function CVApp() {
  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <GeneralInfo />
      <Education />
      <Experience />
    </div>
  );
}

export default CVApp;
