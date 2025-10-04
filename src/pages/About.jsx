import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

export default function About() {
  return (
    <Box
      sx={{
        px: { xs: 2, sm: 4 },
        py: { xs: 14, sm: 10 },
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "justify",
        fontFamily: "Inter, sans-serif",
        backgroundColor: "#ffe4ec",
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, mb: 2, color: "#5C4033", fontSize: { xs: "1.8rem", sm: "2rem" } }}
      >
        About Me
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: "700px",
          color: "#444",
          lineHeight: 1.8,
          mb: 4,
          fontSize: { xs: "0.95rem", sm: "1rem" },
          px: { xs: 1, sm: 0 },
        }}
      >
        Hi, I'm <b>Sawera Fayyaz</b> — a dedicated and creative web developer passionate about building engaging, user-focused digital experiences.
        I specialize in crafting clean, responsive interfaces using <b>React, Material UI, and modern front-end tools.</b> With a strong sense of design and attention to detail, I strive to turn ideas into intuitive, high-performing web applications.
        My goal is to continue growing as a <b>full-stack developer</b>, contribute to meaningful projects, and collaborate with teams that value innovation and creativity.
      </Typography>

      <Typography
        variant="h6"
        sx={{
          mb: 2,
          color: "#5C4033",
          fontWeight: 600,
          fontSize: { xs: "1rem", sm: "1.1rem" },
        }}
      >
        Connect with me:
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Button href="https://github.com/Sawera247" target="_blank" startIcon={<FaGithub />} sx={{ color: "#333", "&:hover": { color: "#000" } }}>
          GitHub
        </Button>
        <Button href="https://www.linkedin.com/in/sawera-fayyaz-a57b16372/" target="_blank" startIcon={<FaLinkedin />} sx={{ color: "#0A66C2", "&:hover": { color: "#004182" } }}>
          LinkedIn
        </Button>
        <Button href="https://www.instagram.com/sawera_fayyaz/" target="_blank" startIcon={<FaInstagram />} sx={{ color: "#E1306C", "&:hover": { color: "#C13584" } }}>
          Instagram
        </Button>
        <Button href="https://www.facebook.com/saira.fayyaz.754" target="_blank" startIcon={<FaFacebook />} sx={{ color: "#1877F2", "&:hover": { color: "#0D5BE1" } }}>
          Facebook
        </Button>
      </Stack>

      <Typography
        variant="body1"
        sx={{
          color: "#555",
          fontSize: { xs: "0.9rem", sm: "1rem" },
          wordBreak: "break-word",
        }}
      >
        📧 Email:{" "}
        <a
          href="mailto:fayyazamajeed@gmail.com"
          style={{ color: "#5C4033", textDecoration: "none" }}
        >
          fayyazamajeed@gmail.com
        </a>
      </Typography>
    </Box>
  );
}
