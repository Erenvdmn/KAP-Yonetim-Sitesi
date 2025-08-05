import * as FaIcons from "react-icons/fa";
import * as IoIcons from "react-icons/io";

export const SidebarData = [
    {
        title: "Funds",
        path: "/home",
        icon: <FaIcons.FaHome />,
        cName: "nav-text"
    },
    {
        title: "Log Out",
        path: "/",
        icon: <IoIcons.IoMdLogOut />,
        cName: "nav-text",
        action: "logout"
    }
]