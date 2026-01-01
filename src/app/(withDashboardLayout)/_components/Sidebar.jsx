import { Layout, Menu } from "antd";
import React, { useState } from "react";
import logo from "@/assets/img/logo.png";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  TrophyOutlined,
  ProjectOutlined,
  ExperimentOutlined,
  StarOutlined,
  BookOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false); // State to track sidebar collapse

  const menuItems = [
    {
      key: "/monir-dashboard",
      icon: <TrophyOutlined />,
      label: "Home",
      onClick: () => router.push("/monir-dashboard"),
    },
    {
      key: "/monir-dashboard/project",
      icon: <ProjectOutlined />,
      label: "Project",
      onClick: () => router.push("/monir-dashboard/project"),
    },
    {
      key: "/monir-dashboard/experience",
      icon: <ExperimentOutlined />,
      label: "Experience",
      onClick: () => router.push("/monir-dashboard/experience"),
    },
    {
      key: "/monir-dashboard/education",
      icon: <BookOutlined />,
      label: "Education",
      onClick: () => router.push("/monir-dashboard/education"),
    },
    {
      key: "/monir-dashboard/technology",
      icon: <StarOutlined />,
      label: "Skills",
      onClick: () => router.push("/monir-dashboard/technology"),
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      className="!h-screen !sticky !top-0 !overflow-y-auto"
    >
      <div className="text-center p-4">
        <Image
          src={logo}
          alt="TraveLeaf"
          width={collapsed ? 40 : 80}
          height={collapsed ? 40 : 80}
          className="mx-auto cursor-pointer"
          onClick={() => router.push("/")}
        />
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[pathname]} // Ensure this key matches the correct route
        items={menuItems}
      />
      {/* {menuItems.map((item) => (
          <Menu.Item key={item.key} icon={item.icon} onClick={item.onClick}>
            {collapsed ? item.icon : item.label}
          </Menu.Item>
        ))} */}
    </Sider>
  );
};

export default Sidebar;
