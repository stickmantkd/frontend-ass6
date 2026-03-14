import styles from "./topmenu.module.css";
import Image from "next/image";
import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <div className={styles.menucontainer}>
      <div className="flex items-center gap-6 ml-auto">
        <TopMenuItem title="Booking" pageRef="/booking" />
        <Image
          src="/img/logo.png"
          alt="logo"
          width={40}
          height={40}
        />
      </div>
    </div>
  );
}
