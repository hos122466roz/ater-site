import { menuHeader } from "@/data/data";
import Item from "./Item";
const NavBar = () => {
  return (
    <nav >
      <ul className="flex items-center gap-x-6 xl:gap-x-10">
        {menuHeader?.map((i) => (
          <Item key={i.id} data={i} />
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
