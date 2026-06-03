import { Typewriter, Link } from "../../ui-components";
import { copyText } from "../../utils";
import Image from "next/image";
import { styles } from "./banner-intro.styles";
import me from "../../../public/images/harris.jpg";

export const BannerIntro = () => (
  <section css={styles.container}>
    <Image src={me} css={styles.pic} alt="Picture of me" />
    <div id="bio">
      <div css={styles.hello}>{copyText.intro.hello}</div>
      <Typewriter />
      <div css={styles.description}>
        {copyText.intro.one}
        <Link
          size={"1.55rem"}
          href="https://www.cloudflare.com/"
          label="Cloudflare"
          active
          target="_blank"
        />
        {copyText.intro.whereImWorking.part1}
        <Link
          size={"1.55rem"}
          href="https://www.cloudflare.com/products/registrar/"
          label="Registrar"
          active
          target="_blank"
        />
        {copyText.intro.whereImWorking.part2}
        <Link
          size={"1.55rem"}
          href="https://www.shipstationglobal.com/"
          label="ShipStation Global"
          active
          target="_blank"
        />
        {copyText.intro.whereImWorking.part3}
        <Link
          size={"1.55rem"}
          href="https://www.stamps.com/"
          label="Stamps.com"
          active
          target="_blank"
        />
        {copyText.intro.whereImWorking.part4}
      </div>
    </div>
  </section>
);
