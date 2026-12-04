import { useState } from "react";
import { Box, Paper, Tab, Tabs, Typography } from "@mui/material";

import AdminRequestForm from "./AdminRequestForm";
import AdminApproval from "./AdminApproval";

const AdminPortal = () => {
    const [tabValue, setTabValue] = useState(0);

    return (
        <Box>
            <Paper
                elevation={0}
                sx={{
                    borderRadius: 3,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E8D9C8",
                    overflow: "hidden",
                }}
            >
                <Tabs
                    value={tabValue}
                    onChange={(_, newValue) => setTabValue(newValue)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        borderBottom: "1px solid #E8D9C8",
                        "& .MuiTab-root": { fontWeight: 600, color: "#681C32" },
                        "& .Mui-selected": { color: "#681C32 !important" },
                        "& .MuiTabs-indicator": { backgroundColor: "#681C32" },
                    }}
                >
                    <Tab label="Admin Request Form" />
                    <Tab label="Admin Approval" />
                </Tabs>

                <Box sx={{ p: { xs: 2, sm: 3 } }}>
                    {tabValue === 0 && (
                        <Box>
                            <AdminRequestForm />
                        </Box>
                    )}

                    {tabValue === 1 && <AdminApproval />}
                </Box>
            </Paper>
        </Box>
    );
};

export default AdminPortal;