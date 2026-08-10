import Image from "next/image";
import Hogwarts from "@/images/hogwarts.png";

export default function Header() {
  return (
    <header className="header">

      <div className="brand">

        <Image
          src={Hogwarts}
          alt="Brasão de Hogwarts"
          width={65}
          height={65}
          className="logo"
        />

        <div>
          <h1>HOGWARTS</h1>
          <span>THE WIZARDING WORLD</span>
        </div>

      </div>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#historia">História</a>
        <a href="#personagens">Personagens</a>
      </nav>

    </header>
  );
}