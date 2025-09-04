import Link from "next/link";

const AboutLayout = ({ children }) => {


  return (
    <div>
      <nav className="mt-6 mb-6">
        <ul className="flex gap-6 ">
          <li>
            <Link href="/about/mission">Mission</Link>
          </li>
          <li>
            <Link href="/about/vission">Vision</Link>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
};

export default AboutLayout;
