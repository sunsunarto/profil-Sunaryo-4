import react from "react";
import { Typography, Menu } from "antd";
import Link from "next/link";

const { Title, Paragraph } = Typography;

function Profile() {
    return (
        <div className="mainCon">
            <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["2"]}>
                <Menu.Item key="1" icon={<HomeOutlined />}>
                    <Link href="/e"></Link>
                </Menu.Item>
                <Menu.Item key="2" icon={<UserOutlined />}>
                    <Link href="/">Dashboard</Link>
                </Menu.Item>
                <Menu.Item key="3" icon={<TeamOutlined />}>
                    <Link href="/">Student</Link>
                </Menu.Item>
                <Menu.Item key="4" icon={<BookOutlined />}>
                    <Link href="/">Setting</Link>
                </Menu.Item>
            </Menu>
        </div>
    );
}

export default Profile;