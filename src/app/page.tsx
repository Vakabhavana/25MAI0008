"use client";

import api, { getAuthToken } from "../services/api";
import { logger } from "../utils/logger";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Chip,
  Button,
  CircularProgress,
  Box,
  TextField,
} from "@mui/material";

import Grid from "@mui/material/Grid";

import RefreshIcon from "@mui/icons-material/Refresh";

import { useEffect, useState } from "react";

type NotificationType = {
  id: string;
  type: string;
  message: string;
  timestamp: string;
};

export default function Home() {
  const [notifications, setNotifications] =
    useState<NotificationType[]>([]);

  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("All");

  const [limit, setLimit] = useState(5);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      logger(
        "API_REQUEST",
        "Fetching notifications"
      );

      const token = await getAuthToken();

      const response = await api.get(
        `/evaluation-service/notifications?limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      logger(
        "API_SUCCESS",
        "Notifications fetched successfully",
        response.data
      );

      const formattedNotifications =
        response.data.map((item: any) => ({
          id: item.ID,
          type: item.Type,
          message: item.Message,
          timestamp: item.Timestamp,
        }));

      setNotifications(formattedNotifications);

      setLoading(false);
    } catch (error) {
      logger(
        "API_ERROR",
        "Failed to fetch notifications",
        error
      );

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [limit]); // Triggers auto-fetch whenever the limit input changes

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter(
          (item) => item.type === filter
        );

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Campus Notification System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        sx={{ mt: 5, mb: 5 }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mb: 4,
          }}
        >
          <Typography
            variant="h3"
            fontWeight="bold"
          >
            Priority Notifications
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={fetchNotifications}
            >
              Refresh Notifications
            </Button>

            <Button
              variant={
                filter === "All"
                  ? "contained"
                  : "outlined"
              }
              onClick={() =>
                setFilter("All")
              }
            >
              All
            </Button>

            <Button
              variant={
                filter === "Placement"
                  ? "contained"
                  : "outlined"
              }
              color="success"
              onClick={() =>
                setFilter("Placement")
              }
            >
              Placement
            </Button>

            <Button
              variant={
                filter === "Result"
                  ? "contained"
                  : "outlined"
              }
              color="primary"
              onClick={() =>
                setFilter("Result")
              }
            >
              Result
            </Button>

            <Button
              variant={
                filter === "Event"
                  ? "contained"
                  : "outlined"
              }
              color="warning"
              onClick={() =>
                setFilter("Event")
              }
            >
              Event
            </Button>

            <TextField
              type="number"
              label="Limit"
              value={limit}
              onChange={(e) =>
                setLimit(
                  Number(e.target.value)
                )
              }
              sx={{ width: 120 }}
            />
          </Box>
        </Box>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 10,
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredNotifications.map(
              (item) => (
                <Grid
                  size={{
                    xs: 12,
                    md: 6,
                    lg: 4,
                  }}
                  key={item.id}
                >
                  <Card
                    sx={{
                      borderRadius: 4,
                      boxShadow: 4,
                      transition: "0.3s",
                      height: "100%",
                      "&:hover": {
                        transform:
                          "scale(1.03)",
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          mb: 2,
                        }}
                      >
                        <Chip
                          label={item.type}
                          color={
                            item.type ===
                            "Placement"
                              ? "success"
                              : item.type ===
                                "Result"
                              ? "primary"
                              : "warning"
                          }
                        />

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          New
                        </Typography>
                      </Box>

                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        gutterBottom
                      >
                        {item.message}
                      </Typography>

                      <Typography color="text.secondary">
                        {item.timestamp}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )
            )}
          </Grid>
        )}
      </Container>
    </>
  );
}