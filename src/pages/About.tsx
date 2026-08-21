import { useEffect } from "react";
import { site } from "../site";

export default function About() {
  useEffect(() => {
    document.title = `About · ${site.name}`;
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold">About</h1>
      <div className="mt-6 space-y-4">
        <p>
          My name is Adam, I'm 19 and I'm French.
        </p>
        <p>
          I was born in Paris and lived in France, Algeria, Angola, Qatar and Switzerland.
        </p>
        <p>
          I'm currently studying Computer Science at EPFL and heading to Imperial College London in September.
        </p>
        <p>
          I like building things. Apps, tools, ideas. Mostly around self improvement and AI.
        </p>
        <p>
          This website is my personal space, a place to store everything I do and share what I learn along the way.
        </p>
        <p>
          If you have questions or just want to talk, feel free to reach out.
        </p>
      </div>
    </div>
  );
}
