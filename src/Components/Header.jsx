import globeImg from "../Images/White_Globe_Icon.png";

export default function Header() {
  return (
    <header>
      <img src={globeImg} alt="Globe icon" />
      <h1>My Travel Journal</h1>
    </header>
  );
}
