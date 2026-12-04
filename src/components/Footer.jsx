import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        // height: "72px",
        height: "60px",
        zIndex: 1201,
        // backgroundColor: "#681C32",
        backgroundColor: "#F8E831",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          // color: "#FFFFFF",
          color: "#047BD5",
          fontSize: 12,
          textAlign: "center",
          px: 2,
        }}
      >
        © {new Date().getFullYear()} Vellingiri Andavar Foundation. All rights
        reserved.
      </Typography>
    </Box>
  );
};

export default Footer;