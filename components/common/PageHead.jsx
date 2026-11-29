import Container from "./Container";
import Kicker from "./Kicker";

export default function PageHead({ kicker, title, children }) {
  return (
    <Container className="pb-[3vw] pt-[7vw]">
      <Kicker>{kicker}</Kicker>
      <h1 className="text-[clamp(3rem,8vw,6.5rem)] font-normal italic leading-[1.02]">{title}</h1>
      {children && <p className="mt-4 max-w-[50ch] text-info">{children}</p>}
    </Container>
  );
}
