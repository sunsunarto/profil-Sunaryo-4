"use client";
import { Menu, Typography, Divider, Space, Button, message, Card } from "antd";
import {UserOutlined, TeamOutlined, BookOutlined, HomeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import Link from "next/link";
import "antd/dist/reset.css";

const { Title, Paragraph, Text } = Typography;

export default function Home() {
  // const handleEdit = () => {
  //   message.success("Edit button clicked");
  // };

  // const handleDelete = () => {
  //   message.success("Delete button clicked");
  // };
    const handleEdit = () => {
    alert("Edit button clicked");
  };

  const handleDelete = () => {
    alert("Delete button clicked");
  };

  const menuItems = [
    {
      key: "1",
      icon: <HomeOutlined />,
      label: <Link href="/">home</Link>,
    },
    {
      key: "2",
      icon: <UserOutlined />,
      label: <Link href="/">Student</Link>,
    },
    {
      key: "3",
      icon: <BookOutlined />,
      label: <Link href="/">About</Link>,
    }
  ];

  return (
    <div className="mainCon">
      <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["1"]} items={menuItems} />
      <div className="content" style={{ textAlign: "center" }}>
        <Space direction="vertical" className="contentCon">
          <Title level={1}>Welcome to the Student Profile</Title>
          <Card className="text" style={{textAlign: "center", border: "1px solid black", padding: "20px", boxShadow: "0 4px 8px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(0,0,0,0.19)", maxWidth: "500px"}}>
            <Paragraph strong>name: </Paragraph>
            <Text>Sunaryo Soengkono</Text>
            <Paragraph strong>description:</Paragraph>
            <Text>Hi, my name is Sunaryo Soengkono, i am a active student at SMK Tri Ratna.</Text>
          </Card>
          <Divider />
          <div className="button">
            <Space>
              <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
                Edit
              </Button>
              <Button type="danger" icon={<DeleteOutlined />} onClick={handleDelete}>
                Delete
              </Button>
            </Space>
          </div>
        </Space>
      </div>
    </div>
  );
}
