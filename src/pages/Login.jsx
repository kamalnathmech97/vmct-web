
import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    InputAdornment,
} from "@mui/material";

const Login = () => {
    const inputStyle = {
        "& .MuiOutlinedInput-root": {
            backgroundColor: "#FFFFFF",
            borderRadius: 2,
            color: "#222222",
            "& fieldset": {
                borderColor: "#333333",
            },
            "&:hover fieldset": {
                borderColor: "#C45A18",
            },
            "&.Mui-focused fieldset": {
                borderColor: "#C45A18",
                borderWidth: "1.5px",
            },
        },
        "& .MuiInputLabel-root": {
            color: "#333333",
        },
        "& .MuiInputLabel-root.Mui-focused": {
            color: "#C45A18",
        },
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                boxSizing: "border-box",
                background: "linear-gradient(135deg, #F8F0E5, #F1E1CE)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 2,
                py: 4,
            }}
        >
            <Card
                sx={{
                    width: "100%",
                    maxWidth: 440,
                    borderRadius: 4,
                    backgroundColor: "#FFFEFC",
                    boxShadow: "0 15px 45px rgba(70,35,30,0.12)",
                    borderTop: "5px solid #C45A18",
                }}
            >
                <CardContent
                    sx={{
                        p: { xs: 3, sm: 5 },
                        "&:last-child": {
                            pb: { xs: 3, sm: 5 },
                        },
                    }}
                >
                    {/* Foundation Header */}
                    <Box textAlign="center" mb={4}>
                        <Typography
                            sx={{
                                fontSize: { xs: 22, sm: 27 },
                                fontWeight: 800,
                                color: "#F28C28",
                                lineHeight: 1.5,
                                textAlign: "center",
                            }}
                        >
                            வெள்ளியங்கிரி ஆண்டவர்  அறக்கட்டளை
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 13,
                                color: "#C45A18",
                                letterSpacing: 1.2,
                                fontWeight: 600,
                                mt: 1,
                                textAlign: "center",
                            }}
                        >
                            (Seedling the Future)
                        </Typography>
                    </Box>

                    {/* Login Subtitle */}
                    <Typography
                        variant="body2"
                        sx={{
                            textAlign: "center",
                            color: "#887C75",
                            mb: 2,
                            mt: 2,
                        }}
                    >
                        Please sign in to continue
                    </Typography>

                    {/* Username */}
                    <TextField
                        fullWidth
                        label="Username"
                        margin="normal"
                        sx={inputStyle}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">

                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* Password */}
                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        margin="normal"
                        sx={inputStyle}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">

                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* Forgot Password */}
                    <Typography
                        textAlign="right"
                        sx={{
                            mt: 1,
                            color: "#F28C28",
                            fontSize: 13,
                            cursor: "pointer",
                            fontWeight: 600,
                            "&:hover": {
                                color: "#C45A18",
                            },
                        }}
                    >
                        Forgot Password?
                    </Typography>

                    {/* Login Button */}
                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            mt: 3,
                            py: 1.5,
                            borderRadius: 2,
                            backgroundColor: "#F28C28",
                            color: "#FFFFFF",
                            fontWeight: 700,
                            letterSpacing: 1,
                            fontSize: 15,
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#4D1425",
                                boxShadow: "0 5px 15px rgba(104,28,50,0.2)",
                            },
                        }}
                    >
                        SIGN IN
                    </Button>

                    {/* Footer */}
                    <Typography
                        textAlign="center"
                        sx={{
                            mt: 4,
                            fontSize: 11,
                            color: "#A69A91",
                            letterSpacing: 0.5,
                        }}
                    >
                        © {new Date().getFullYear()} Vellingiri Andavar Foundation
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Login;