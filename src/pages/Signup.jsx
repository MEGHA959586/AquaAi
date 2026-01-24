import {
  Box,
  TextField,
  Button,
  MenuItem,
  Divider,
  Typography,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import AuthLayout from "../components/AuthLayout";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <AuthLayout>
      <Box display="flex" flexDirection="column" gap={1.6}>
        <Box display="flex" gap={1.2}>
          <TextField fullWidth label="Full Name" size="small" />
          <TextField fullWidth label="Email" size="small" />
        </Box>

        <Box display="flex" gap={1.2}>
          <TextField fullWidth label="Phone" size="small" />
          <TextField fullWidth label="Organization" size="small" />
        </Box>

        <TextField select label="Role" size="small" fullWidth>
          <MenuItem value="admin">Administrator</MenuItem>
          <MenuItem value="engineer">Water Engineer</MenuItem>
          <MenuItem value="operator">Field Operator</MenuItem>
          <MenuItem value="consumer">Consumer</MenuItem>
        </TextField>

        <Box display="flex" gap={1.2}>
          <TextField fullWidth type="password" label="Password" size="small" />
          <TextField
            fullWidth
            type="password"
            label="Confirm Password"
            size="small"
          />
        </Box>

        <Button
          variant="contained"
          sx={{
            mt: 1,
            py: 1.2,
            borderRadius: "14px",
            background: "linear-gradient(135deg, #1565C0, #1E88E5)",
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "0 8px 20px rgba(21,101,192,0.35)",
          }}
        >
          Create account
        </Button>

        <Divider sx={{ my: 1 }}>or</Divider>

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

        <Typography
          fontSize="0.85rem"
          textAlign="center"
          mt={1}
          mb={2}
        >
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#1565C0", fontWeight: 600 }}>
            Login
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
