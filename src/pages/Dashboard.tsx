import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Layout,
  Menu,
  Input,
  Button,
  Card,
  Avatar,
  Dropdown,
  Typography,
  message,
  Space,
  Drawer,
  List,
  Tag,
  Empty,
  Modal,
  Tooltip,
  Affix,
} from "antd";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/mockApi";
import { Note } from "../types";
import {
  PlusOutlined,
  SearchOutlined,
  DeleteOutlined,
  LogoutOutlined,
  MenuOutlined,
  FileTextOutlined,
  SaveOutlined,
  CheckCircleOutlined,
  UserOutlined,
  CloseOutlined,
  EditOutlined,
  MoreOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { confirm } = Modal;

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Editor State
  const [editorTitle, setEditorTitle] = useState("");
  const [editorContent, setEditorContent] = useState("");

  // Fetch Notes
  const fetchNotes = useCallback(async () => {
    try {
      const response = await api.listNotes();
      setNotes(response.notes || []);
    } catch (error) {
      console.error("Failed to fetch notes", error);
      setNotes([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Handle Note Selection
  useEffect(() => {
    if (selectedNoteId) {
      const note = notes.find((n) => n.id === selectedNoteId);
      if (note) {
        setEditorTitle(note.title || "");
        setEditorContent(note.content || "");
        // On mobile, close menu when selecting
        if (window.innerWidth < 768) {
          setMobileMenuOpen(false);
        }
      }
    } else {
      setEditorTitle("");
      setEditorContent("");
    }
  }, [selectedNoteId, notes]);

  const handleCreateNote = async () => {
    try {
      const newNote = await api.createNote({ title: "", content: "" });
      setNotes([newNote, ...notes]);
      setSelectedNoteId(newNote.id);
    } catch (error) {
      console.error("Failed to create note", error);
    }
  };

  const handleDeleteNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    confirm({
      title: "Delete Note",
      icon: <ExclamationCircleOutlined />,
      content:
        "Are you sure you want to delete this note? This action cannot be undone.",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await api.deleteNote(id);
          setNotes(notes.filter((n) => n.id !== id));
          if (selectedNoteId === id) setSelectedNoteId(null);
          message.success("Note deleted successfully");
        } catch (error) {
          console.error("Failed to delete note", error);
          message.error("Failed to delete note");
        }
      },
    });
  };

  // Debounced Auto-save
  const saveTimeoutRef = useRef<any>(null);

  const handleEditorChange = (field: "title" | "content", value: string) => {
    if (field === "title") setEditorTitle(value);
    if (field === "content") setEditorContent(value);

    if (!selectedNoteId) return;

    setIsSaving(true);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const updated = await api.updateNote(selectedNoteId, {
          title: field === "title" ? value : editorTitle,
          content: field === "content" ? value : editorContent,
        });

        // Update local list state to reflect changes (e.g. title in sidebar)
        setNotes((prev) =>
          prev
            .map((n) => (n.id === selectedNoteId ? updated : n))
            .sort(
              (a, b) =>
                new Date(b.updated_at).getTime() -
                new Date(a.updated_at).getTime()
            )
        );
      } catch (error) {
        console.error("Auto-save failed", error);
      } finally {
        setIsSaving(false);
      }
    }, 1000);
  };

  const filteredNotes = notes.filter(
    (n) =>
      (n.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.content || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  // User menu items
  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      onClick: logout,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Desktop Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        collapsedWidth={0}
        trigger={null}
        width={320}
        style={{
          background: "#ffffff",
          borderRight: "1px solid #e2e8f0",
        }}
      >
        <SidebarContent
          user={user}
          notes={filteredNotes}
          selectedNoteId={selectedNoteId}
          onSelect={setSelectedNoteId}
          onCreate={handleCreateNote}
          onDelete={handleDeleteNote}
          onSearch={setSearchQuery}
          onLogout={logout}
          collapsed={collapsed}
        />
      </Sider>

      {/* Mobile Drawer */}
      <Drawer
        title={null}
        placement="left"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        width={280}
        bodyStyle={{ padding: 0 }}
        headerStyle={{ display: "none" }}
      >
        <SidebarContent
          user={user}
          notes={filteredNotes}
          selectedNoteId={selectedNoteId}
          onSelect={(id) => {
            setSelectedNoteId(id);
            setMobileDrawerOpen(false);
          }}
          onCreate={handleCreateNote}
          onDelete={handleDeleteNote}
          onSearch={setSearchQuery}
          onLogout={logout}
          collapsed={false}
        />
      </Drawer>

      <Layout>
        {/* Header */}
        <Affix offsetTop={0}>
          <Header
            style={{
              background: "#ffffff",
              borderBottom: "1px solid #e2e8f0",
              padding: "0 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
            }}
          >
            <Space>
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setMobileDrawerOpen(true)}
                style={{ display: collapsed ? "inline-flex" : "none" }}
              />
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{ display: collapsed ? "none" : "inline-flex" }}
              />
            </Space>

            <Space>
              {isSaving ? (
                <Tag icon={<SaveOutlined />} color="processing">
                  Saving...
                </Tag>
              ) : (
                <Tag icon={<CheckCircleOutlined />} color="success">
                  Saved
                </Tag>
              )}
            </Space>
          </Header>
        </Affix>

        {/* Main Content */}
        <Content
          style={{ background: "#f8fafc", minHeight: "calc(100vh - 64px)" }}
        >
          {selectedNoteId ? (
            <div
              style={{ maxWidth: 800, margin: "0 auto", padding: "48px 24px" }}
            >
              <div style={{ marginBottom: 24 }}>
                <Title
                  level={1}
                  editable={{
                    onChange: (value) => handleEditorChange("title", value),
                    triggerType: ["text"],
                    icon: <EditOutlined />,
                  }}
                  style={{
                    margin: 0,
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    border: "none",
                    background: "transparent",
                  }}
                >
                  {editorTitle || "Untitled Note"}
                </Title>
              </div>

              <Paragraph
                editable={{
                  onChange: (value) => handleEditorChange("content", value),
                  triggerType: ["text"],
                  icon: <EditOutlined />,
                }}
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.7,
                  color: "#374151",
                  minHeight: "60vh",
                  border: "none",
                  background: "transparent",
                }}
                placeholder="Start typing your thoughts..."
              >
                {editorContent}
              </Paragraph>
            </div>
          ) : (
            <div
              style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 32,
                }}
              >
                <div>
                  <Title
                    level={1}
                    style={{ margin: 0, color: "#0f172a", fontWeight: 700 }}
                  >
                    Your Notes
                  </Title>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "#64748b",
                      marginTop: 4,
                      display: "block",
                    }}
                  >
                    {notes.length === 0
                      ? "No notes yet. Create your first note to get started."
                      : `${notes.length} note${
                          notes.length === 1 ? "" : "s"
                        } in total`}
                  </Text>
                </div>
                <Button
                  type="primary"
                  size="large"
                  icon={<PlusOutlined />}
                  onClick={handleCreateNote}
                  style={{
                    background:
                      "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                    border: "none",
                    height: 48,
                    fontSize: 16,
                    fontWeight: 600,
                    borderRadius: 12,
                    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
                  }}
                >
                  New Note
                </Button>
              </div>

              {notes.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "50vh",
                    textAlign: "center",
                  }}
                >
                  <Empty
                    image={
                      <div
                        style={{
                          width: 120,
                          height: 120,
                          borderRadius: 16,
                          background:
                            "linear-gradient(135deg, #dbeafe 0%, #e9d5ff 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: 24,
                          position: "relative",
                        }}
                      >
                        <FileTextOutlined
                          style={{ fontSize: 48, color: "#2563eb" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: -8,
                            right: -8,
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <PlusOutlined
                            style={{ fontSize: 12, color: "white" }}
                          />
                        </div>
                      </div>
                    }
                    description={
                      <div>
                        <Title
                          level={3}
                          style={{ color: "#374151", marginBottom: 16 }}
                        >
                          No notes yet
                        </Title>
                        <Text
                          style={{
                            fontSize: 16,
                            color: "#6b7280",
                            maxWidth: 400,
                            display: "block",
                            marginBottom: 24,
                          }}
                        >
                          Start capturing your thoughts by creating your first
                          note
                        </Text>
                      </div>
                    }
                  />
                </div>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(300px, 1fr))",
                    gap: 24,
                    alignItems: "start",
                  }}
                >
                  {filteredNotes.map((note) => (
                    <Card
                      key={note.id}
                      style={{
                        cursor: "pointer",
                        border: "1px solid #e2e8f0",
                        borderRadius: 12,
                        transition: "all 0.2s ease",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                        background: "#ffffff",
                      }}
                      styles={{
                        body: {
                          padding: 20,
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                        },
                      }}
                      onClick={() => setSelectedNoteId(note.id)}
                      hoverable
                    >
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            marginBottom: 12,
                          }}
                        >
                          <Title
                            level={4}
                            style={{
                              margin: 0,
                              fontSize: "1.125rem",
                              fontWeight: 600,
                              color: "#0f172a",
                              lineHeight: 1.4,
                              flex: 1,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {note.title || "Untitled"}
                          </Title>
                        </div>

                        <Paragraph
                          style={{
                            fontSize: "0.875rem",
                            lineHeight: 1.5,
                            color: "#64748b",
                            margin: 0,
                            flex: 1,
                            display: "-webkit-box",
                            WebkitLineClamp: 4,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            wordBreak: "break-word",
                          }}
                        >
                          {note.content || "No content yet..."}
                        </Paragraph>
                      </div>

                      <div
                        style={{
                          marginTop: 16,
                          paddingTop: 12,
                          borderTop: "1px solid #f1f5f9",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Text style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                          {new Date(note.updated_at).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </Text>
                        <Button
                          type="text"
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteNote(note.id, e);
                          }}
                          danger
                          style={{
                            opacity: 0.6,
                            transition: "opacity 0.2s ease",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.opacity = "1")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.opacity = "0.6")
                          }
                        />
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </Content>
      </Layout>
    </Layout>
  );
};

interface SidebarProps {
  user: any;
  notes: Note[];
  selectedNoteId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onSearch: (q: string) => void;
  onLogout: () => void;
  collapsed: boolean;
}

const SidebarContent: React.FC<SidebarProps> = ({
  user,
  notes,
  selectedNoteId,
  onSelect,
  onCreate,
  onDelete,
  onSearch,
  onLogout,
  collapsed,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#ffffff",
      }}
    >
      {/* User Info */}
      <div
        style={{
          padding: "24px 16px",
          borderBottom: "1px solid #e2e8f0",
          background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: collapsed ? 0 : 16,
          }}
        >
          <Space>
            <Avatar
              size="large"
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                fontWeight: 600,
              }}
            >
              {user?.full_name?.charAt(0) || "U"}
            </Avatar>
            {!collapsed && (
              <div>
                <Text strong style={{ display: "block", fontSize: 14 }}>
                  {user?.full_name}
                </Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {user?.email}
                </Text>
              </div>
            )}
          </Space>
          {!collapsed && (
            <Button
              type="text"
              icon={<LogoutOutlined />}
              onClick={onLogout}
              style={{ color: "#64748b" }}
            />
          )}
        </div>
      </div>

      {/* Search & Add */}
      <div style={{ padding: "16px" }}>
        <Space direction="vertical" style={{ width: "100%" }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={onCreate}
            block
            style={{
              background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
              border: "none",
              height: 40,
              fontWeight: 600,
              borderRadius: 8,
            }}
          >
            {!collapsed && "New Note"}
          </Button>

          {!collapsed && (
            <Search
              placeholder="Search notes..."
              onChange={(e) => onSearch(e.target.value)}
              style={{ borderRadius: 8 }}
            />
          )}
        </Space>
      </div>

      {/* Note List */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px",
        }}
      >
        {notes.length === 0 ? (
          <Empty
            image={
              <FileTextOutlined style={{ fontSize: 48, color: "#cbd5e1" }} />
            }
            description={
              !collapsed ? (
                <div>
                  <Text type="secondary">No notes yet</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Create your first note to get started
                  </Text>
                </div>
              ) : null
            }
            style={{ padding: "48px 0" }}
          />
        ) : (
          <List
            dataSource={notes}
            renderItem={(note) => (
              <List.Item
                style={{
                  padding: 8,
                  borderRadius: 8,
                  marginBottom: 4,
                  cursor: "pointer",
                  background:
                    selectedNoteId === note.id
                      ? "linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%)"
                      : "#ffffff",
                  border:
                    selectedNoteId === note.id
                      ? "1px solid #2563eb"
                      : "1px solid #e2e8f0",
                  transition: "all 0.2s ease",
                }}
                onClick={() => onSelect(note.id)}
                actions={
                  !collapsed
                    ? [
                        <Tooltip title="Delete note" key="delete">
                          <Button
                            type="text"
                            size="small"
                            icon={<DeleteOutlined />}
                            onClick={(e) => onDelete(note.id, e)}
                            danger
                            style={{ opacity: 0.7 }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.opacity = "1")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.opacity = "0.7")
                            }
                          />
                        </Tooltip>,
                      ]
                    : []
                }
              >
                <List.Item.Meta
                  title={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Text
                        strong
                        style={{
                          fontSize: 14,
                          color:
                            selectedNoteId === note.id ? "#2563eb" : "#0f172a",
                          margin: 0,
                          flex: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {note.title || "Untitled"}
                      </Text>
                      {selectedNoteId === note.id && (
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#2563eb",
                            animation: "pulse 2s infinite",
                          }}
                        />
                      )}
                    </div>
                  }
                  description={
                    !collapsed && (
                      <div>
                        <Text
                          type="secondary"
                          style={{
                            fontSize: 12,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            lineHeight: 1.4,
                            marginBottom: 8,
                          }}
                        >
                          {note.content || "No additional text"}
                        </Text>
                        <Tag size="small" style={{ fontSize: 10 }}>
                          {new Date(note.updated_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </Tag>
                      </div>
                    )
                  }
                />
              </List.Item>
            )}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
