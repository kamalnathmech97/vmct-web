
import { useState } from "react";
import {
    Box,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    IconButton,
    useMediaQuery,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import YardOutlinedIcon from "@mui/icons-material/YardOutlined";

const drawerWidth = 200;


const SidebarLayout = ({ menuItems }) => {

    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

    const location = useLocation();
    const navigate = useNavigate();

    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNavigation = (path) => {
        navigate(path);
        setMobileOpen(false);
    };

    const sidebarContent = (
        <Box
            sx={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#047BD5",
                color: "#FFFFFF",
            }}
        >
            {/* Foundation Branding */}
            <Box
                sx={{
                    px: 2,
                    py: 3,
                    textAlign: "center",
                    borderBottom: "1px solid rgba(255,255,255,0.25)",
                }}
            >
                <Typography
                    sx={{
                        fontSize: 19,
                        fontWeight: 700,
                        lineHeight: 1.6,
                    }}
                >
                    Vellingiri Andavar Foundation
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 0.5,
                        mt: 0.5,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 13,
                            letterSpacing: 0.8,
                        }}
                    >
                        Seedling the Future
                    </Typography>

                    <YardOutlinedIcon
                        sx={{
                            fontSize: 22,
                            color: "#90EE90", 
                        }}
                    />
                </Box>
            </Box>

            {/* Navigation Menu */}
            <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>

                {menuItems.map((item) => {
                    const isActive =
                        location.pathname === item.path ||
                        location.pathname.startsWith(item.path + "/");

                    return (
                        <ListItemButton
                            key={item.path}
                            selected={isActive}
                            onClick={() => handleNavigation(item.path)}
                            sx={{
                                mb: 1,
                                borderRadius: 2,
                                minHeight: 48,
                                color: "#FFFFFF",
                                transition: "all 0.2s ease",

                                "& .MuiListItemIcon-root": {
                                    color: "#FFFFFF",
                                    minWidth: 42,
                                },

                                "&:hover": {
                                    backgroundColor: "#681C32",
                                    color: "#FFFFFF",
                                },

                                "&:hover .MuiListItemIcon-root": {
                                    color: "#FFFFFF",
                                },

                                "&.Mui-selected": {
                                    backgroundColor: "#681C32",
                                    color: "#FFFFFF",
                                    fontWeight: 700,
                                },

                                "&.Mui-selected .MuiListItemIcon-root": {
                                    color: "#FFFFFF",
                                },

                                "&.Mui-selected:hover": {
                                    backgroundColor: "#4D1425",
                                },
                            }}
                        >
                            <ListItemIcon>
                                {item.icon}
                            </ListItemIcon>

                            <ListItemText
                                primary={item.title}
                                primaryTypographyProps={{
                                    fontSize: 14,
                                    fontWeight: isActive ? 700 : 500,
                                }}
                            />
                        </ListItemButton>
                    );
                })}

            </List>

            {/* Logout */}
            <Box sx={{ px: 1.5, pb: 2 }}>
                <ListItemButton
                    onClick={() => {
                        // Add logout functionality here
                        console.log("Logout clicked");
                    }}
                    sx={{
                        borderRadius: 2,
                        color: "#FFFFFF",

                        "& .MuiListItemIcon-root": {
                            color: "#FFFFFF",
                            minWidth: 42,
                        },

                        "&:hover": {
                            backgroundColor: "#681C32",
                        },
                    }}
                >
                    <ListItemIcon>
                        <LogoutIcon />
                    </ListItemIcon>

                    <ListItemText
                        primary="Logout"
                        primaryTypographyProps={{
                            fontSize: 14,
                            fontWeight: 600,
                        }}
                    />
                </ListItemButton>
            </Box>
        </Box>
    );

    return (
        <Box
            component="aside"
            sx={{
                width: isDesktop ? drawerWidth : "auto",
                flexShrink: 0,
                alignSelf: "stretch",
            }}
        >
            {!isDesktop && (
                <IconButton
                    aria-label="Open navigation menu"
                    onClick={() => setMobileOpen(true)}
                    sx={{ m: 1, color: "#681C32" }}
                >
                    <MenuIcon />
                </IconButton>
            )}

            {/* Desktop Sidebar */}
            {isDesktop && (
                <Drawer
                    variant="permanent"
                    sx={{
                        width: drawerWidth,
                        flexShrink: 0,
                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                            boxSizing: "border-box",
                            border: "none",
                            position: "relative",
                            height: "100%",
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            )}

            {/* Mobile Sidebar */}
            {!isDesktop && (
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                    ModalProps={{
                        keepMounted: true,
                    }}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                            border: "none",
                            backgroundColor: "#F28C28",
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            )}
        </Box>
    );
};

export default SidebarLayout;
