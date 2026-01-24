import { Box, Paper, Typography } from "@mui/material";
import WaterDropIcon from "@mui/icons-material/WaterDrop";

export default function AuthLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E3F2FD, #BBDEFB)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 4, // prevents touching viewport edges
      }}
    >
      <Paper
        elevation={20}
        sx={{
          width: "900px",
          minHeight: "520px", // ✅ FIX: flexible height
          display: "flex",
          borderRadius: "26px",
          overflow: "hidden",
        }}
      >
        {/* LEFT FORM */}
        <Box
          sx={{
            width: "50%",
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ color: "#0D47A1", mb: 0.5 }}
          >
            AquaSense
          </Typography>

          <Typography sx={{ color: "#607D8B", mb: 3 }}>
            Smart water supply management system
          </Typography>

          {children}
        </Box>

        {/* RIGHT INFO PANEL */}
        <Box
          sx={{
            width: "50%",
            background:
              "linear-gradient(160deg, #0D47A1 0%, #1976D2 60%, #42A5F5 100%)",
            color: "#fff",
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <WaterDropIcon sx={{ fontSize: 70, mb: 2 }} />

          <Typography variant="h4" fontWeight={700} mb={1}>
            AquaSense
          </Typography>

          <Typography sx={{ opacity: 0.9 }}>
            Intelligent monitoring & secure access
          </Typography>

          <Box mt={3} sx={{ fontSize: "0.9rem", lineHeight: 1.8 }}>
            • Leak Detection<br />
            • Flow Monitoring<br />
            • Role-Based Access<br />
            • Smart City Ready
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
