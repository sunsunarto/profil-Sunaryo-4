"use client";
import { Menu, Typography, Divider, Space, Button, message } from "antd";
import {UserOutlined, TeamOutlined, BookOutlined, HomeOutlined, EditOutlined, DeleteOutlined} from "@ant-design/icons";
import Link from "next/link";

const { Title, Paragraph } = Typography;

export default function Home() {
  const handleEdit = () => {
    message.info('Edit button clicked');
  };

  const handleDelete = () => {
    message.warning('Delete button clicked');
  };
  return (
    <div className="mainCon">
      <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["1"]}>
        <Menu.Item key="1" icon={<HomeOutlined />}>
          <Link href="/">home</Link>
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
      <div className="content" style={{textAlign: "center"}}>
        <Space direction="vertical" className="contentCon">
          <Title level={1}>Welcome to the Student Profile</Title>
          <Space direction="vertical" className="text" style={{textAlign: "center", border: "1px solid black", padding: "20px"}}>
            <Paragraph>name: Sunaryo Soengkono</Paragraph>
            <Paragraph>description: this is a student profile</Paragraph>
          </Space>
          <div className="button">
            <Space>
              <Divider />
              <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>Edit</Button>
              <Button type="danger" icon={<DeleteOutlined />} onClick={handleDelete}>Delete</Button>
            </Space>
          </div>
        </Space>
      </div>
    </div>
  );
}

