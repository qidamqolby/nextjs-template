import { useMemo, useState } from "react";
import SendOutlined from "@mui/icons-material/SendOutlined";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { PageHeader } from "@/components/ui/page-header";

type DemoMessage = {
  id: string;
  text: string;
  sender: "customer" | "agent";
  time: string;
};

type DemoConversation = {
  id: string;
  name: string;
  email: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: DemoMessage[];
};

const initialConversations: DemoConversation[] = [
  {
    id: "olivia",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    lastMessage: "Thank you, that helps!",
    time: "10:42 AM",
    unread: 2,
    online: true,
    messages: [
      {
        id: "olivia-1",
        text: "Hi, can you help me check my latest order?",
        sender: "customer",
        time: "10:38 AM",
      },
      {
        id: "olivia-2",
        text: "Of course. I can see order #1048 is being prepared.",
        sender: "agent",
        time: "10:40 AM",
      },
      {
        id: "olivia-3",
        text: "Thank you, that helps!",
        sender: "customer",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: "phoenix",
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    lastMessage: "Do you have this in another color?",
    time: "10:18 AM",
    unread: 1,
    online: false,
    messages: [
      {
        id: "phoenix-1",
        text: "Do you have this in another color?",
        sender: "customer",
        time: "10:18 AM",
      },
    ],
  },
  {
    id: "lana",
    name: "Lana Steiner",
    email: "lana@example.com",
    lastMessage: "I will wait for the update.",
    time: "Yesterday",
    unread: 0,
    online: false,
    messages: [
      {
        id: "lana-1",
        text: "I will wait for the update.",
        sender: "customer",
        time: "4:26 PM",
      },
    ],
  },
];

export function ChatDemo() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(initialConversations[0].id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");

  const filteredConversations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return conversations.filter((conversation) =>
      [conversation.name, conversation.email, conversation.lastMessage]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [conversations, query]);
  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId,
  );

  const selectConversation = (conversationId: string) => {
    setSelectedId(conversationId);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? { ...conversation, unread: 0 }
          : conversation,
      ),
    );
  };

  const sendMessage = () => {
    const text = draft.trim();
    if (!text || !selectedConversation) return;

    const message: DemoMessage = {
      id: "message-" + Date.now(),
      text,
      sender: "agent",
      time: "Just now",
    };
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedConversation.id
          ? {
              ...conversation,
              lastMessage: text,
              time: "Just now",
              messages: [...conversation.messages, message],
            }
          : conversation,
      ),
    );
    setDraft("");
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={3}>
        <PageHeader
          title="Live chat"
          description="A local demo of a customer conversation inbox."
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Support" },
            { label: "Live chat" },
          ]}
        />

        <Alert severity="info">
          Demo only. Messages stay in this page session and are not delivered to
          a service.
        </Alert>

        <Paper
          component="section"
          aria-label="Live chat demo"
          variant="outlined"
          sx={{ overflow: "hidden" }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "minmax(260px, 320px) minmax(0, 1fr)",
              },
              minHeight: { xs: 760, md: 620 },
            }}
          >
            <Stack
              sx={{
                minWidth: 0,
                borderRight: { md: 1 },
                borderBottom: { xs: 1, md: 0 },
                borderColor: "divider",
              }}
            >
              <Box sx={{ p: 2 }}>
                <Typography component="h2" variant="h6" sx={{ mb: 1.5 }}>
                  Conversations
                </Typography>
                <TextField
                  size="small"
                  fullWidth
                  label="Search conversations"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </Box>
              <Divider />
              <List disablePadding sx={{ overflowY: "auto" }}>
                {filteredConversations.map((conversation) => (
                  <ListItemButton
                    key={conversation.id}
                    selected={conversation.id === selectedId}
                    onClick={() => selectConversation(conversation.id)}
                    sx={{ px: 2, py: 1.5 }}
                  >
                    <ListItemAvatar sx={{ minWidth: 52 }}>
                      <Badge
                        color="primary"
                        badgeContent={
                          conversation.unread > 0
                            ? conversation.unread
                            : undefined
                        }
                        overlap="circular"
                      >
                        <Avatar alt={conversation.name}>
                          {conversation.name.slice(0, 1)}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    <ListItemText
                      primary={conversation.name}
                      secondary={conversation.lastMessage}
                      slotProps={{
                        primary: { variant: "subtitle2" },
                        secondary: { variant: "body2", noWrap: true },
                      }}
                    />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        alignSelf: "flex-start",
                        ml: 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {conversation.time}
                    </Typography>
                  </ListItemButton>
                ))}
                {filteredConversations.length === 0 && (
                  <Typography
                    color="text.secondary"
                    variant="body2"
                    sx={{ p: 2 }}
                  >
                    No matching conversations.
                  </Typography>
                )}
              </List>
            </Stack>

            {selectedConversation ? (
              <Stack sx={{ minWidth: 0, minHeight: 0 }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center", p: 2 }}
                >
                  <Avatar alt={selectedConversation.name}>
                    {selectedConversation.name.slice(0, 1)}
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="subtitle1" noWrap>
                      {selectedConversation.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {selectedConversation.email}
                    </Typography>
                  </Box>
                  <Chip
                    size="small"
                    label={selectedConversation.online ? "Online" : "Offline"}
                    color={selectedConversation.online ? "success" : "default"}
                    variant="outlined"
                  />
                </Stack>
                <Divider />
                <Stack
                  component="ol"
                  spacing={1.5}
                  sx={{
                    flexGrow: 1,
                    minHeight: 300,
                    maxHeight: { xs: 360, md: 420 },
                    overflowY: "auto",
                    listStyle: "none",
                    m: 0,
                    p: 2,
                  }}
                >
                  {selectedConversation.messages.map((message) => {
                    const isAgent = message.sender === "agent";
                    return (
                      <Box
                        component="li"
                        key={message.id}
                        sx={{
                          alignSelf: isAgent ? "flex-end" : "flex-start",
                          maxWidth: "min(85%, 480px)",
                        }}
                      >
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 1.5,
                            bgcolor: isAgent
                              ? "action.selected"
                              : "background.paper",
                          }}
                        >
                          <Typography variant="body2">
                            {message.text}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: "block",
                              mt: 0.5,
                              textAlign: "right",
                            }}
                          >
                            {message.time}
                          </Typography>
                        </Paper>
                      </Box>
                    );
                  })}
                </Stack>
                <Divider />
                <Stack
                  component="form"
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage();
                  }}
                  sx={{ p: 2, alignItems: { sm: "flex-end" } }}
                >
                  <TextField
                    fullWidth
                    size="small"
                    label="Message"
                    placeholder="Type a message"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    endIcon={<SendOutlined />}
                    disabled={draft.trim().length === 0}
                  >
                    Send
                  </Button>
                </Stack>
              </Stack>
            ) : (
              <Box sx={{ display: "grid", placeItems: "center", p: 3 }}>
                <Typography color="text.secondary">
                  Select a conversation to view the thread.
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Stack>
    </Box>
  );
}
