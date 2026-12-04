import { Box, Typography } from "@mui/material";
import templeImage from "../assets/sri-ranganathasvamy.png";

const Header = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "64px",
        zIndex: 1201,
        // backgroundColor: "#681C32",
        backgroundColor: "#F8E831",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Box
        component="img"
        src={templeImage}
        alt="Temple" 
        sx={{
          position: "absolute",
          left: { xs: 12, sm: 75 },
          width: { xs: 36, sm: 50 },
          height: { xs: 36, sm: 50 },
          objectFit: "contain",
          filter: "brightness(0) saturate(100%) invert(14%) sepia(96%) saturate(5890%) hue-rotate(352deg) brightness(93%) contrast(113%)",
        }}
      />
      <Typography
        sx={{
            // color: "#FFFFFF",
            color: "#047BD5",
            fontWeight: 700,
            textAlign: "center",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: {
              xs: "13px",
              sm: "15px",
              md: "18px",
            },
            lineHeight: 1.3,
            maxWidth: { xs: "calc(100vw - 80px)", sm: "calc(100vw - 104px)" },
            wordBreak: "break-word",
          }}
        >
          வேலாண்டிபாளையம் அருள்மிகு ஸ்ரீ வெள்ளியங்கிரி ஆண்டவர் அன்னதானக் கமிட்டி
      </Typography>
    </Box>
  );
};

export default Header;