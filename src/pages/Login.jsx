import { Box, TextField, Button, Divider, Typography } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import AuthLayout from "../components/AuthLayout";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <AuthLayout>
      <Box display="flex" flexDirection="column" gap={1.8}>
        <TextField label="Username / Email" size="small" fullWidth />
        <TextField type="password" label="Password" size="small" fullWidth />

        <Button
          variant="contained"
          sx={{
            py: 1.2,
            borderRadius: "14px",
            background: "linear-gradient(135deg, #1565C0, #1E88E5)",
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          Login
        </Button>

        <Divider>or</Divider>

        <Box display="flex" gap={1}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{ borderRadius: "12px", textTransform: "none" }}
          >
            Google
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<FacebookIcon />}
            sx={{ borderRadius: "12px", textTransform: "none" }}
          >
            Facebook
          </Button>
        </Box>

        <Typography fontSize="0.85rem" textAlign="center">
          Don’t have an account?{" "}
          <Link to="/signup" style={{ color: "#1565C0", fontWeight: 600 }}>
            Sign up
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
