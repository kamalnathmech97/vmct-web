import { useState } from "react";
import { Box, Chip, Switch, Typography } from "@mui/material";
import DataTable from "../../components/datatable/DataTable";



const BRAND = "#681C32";

const initialRows = [
    { slNo: 1, fullName: "Ramesh Kumar", mobile: "9876543210", email: "ramesh@example.com", trustee: "Yes", committeeMember: "Yes", isAdmin: true },
    { slNo: 2, fullName: "Suresh Babu", mobile: "9876543211", email: "suresh@example.com", trustee: "No", committeeMember: "Yes", isAdmin: false },
    { slNo: 3, fullName: "Lakshmi", mobile: "9876543212", email: "lakshmi@example.com", trustee: "No", committeeMember: "No", isAdmin: false },
    { slNo: 4, fullName: "Murugan", mobile: "9876543213", email: "murugan@example.com", trustee: "Yes", committeeMember: "No", isAdmin: false },
    { slNo: 5, fullName: "Priya", mobile: "9876543214", email: "priya@example.com", trustee: "No", committeeMember: "Yes", isAdmin: true },
];

const AdminApproval = () => {
    const [rows, setRows] = useState(initialRows);

    const handleToggle = (slNo, checked) => {
        // TODO: call your approve / revoke admin API here
        setRows((prev) =>
            prev.map((r) => (r.slNo === slNo ? { ...r, isAdmin: checked } : r))
        );
    };

    const columns = [
        { headerName: "Serial No", field: "slNo" },
        { headerName: "Full Name", field: "fullName" },
        { headerName: "Mobile", field: "mobile" },
        { headerName: "Email", field: "email" },
        { headerName: "Trustee", field: "trustee" },
        { headerName: "Committee Member", field: "committeeMember" },
        {
            headerName: "Status",
            field: "isAdmin",
            cellRenderer: (params) => (
                <Chip
                    size="small"
                    label={params.value ? "Approved" : "Pending"}
                    sx={{
                        fontWeight: 600,
                        color: params.value ? "#1B5E20" : "#8A5A00",
                        backgroundColor: params.value ? "#E6F4EA" : "#FFF4DB",
                    }}
                />
            ),
        },
        {
            headerName: "Approve Admin",
            field: "approve",
            sortable: false,
            filter: false,
            width: 140,
            cellRenderer: (params) => (
                <Switch
                    checked={Boolean(params.data.isAdmin)}
                    onChange={(e) =>
                        handleToggle(params.data.slNo, e.target.checked)
                    }
                    inputProps={{
                        "aria-label": `Approve ${params.data.fullName} as admin`,
                    }}
                    sx={{
                        "& .MuiSwitch-switchBase.Mui-checked": { color: BRAND },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                            backgroundColor: BRAND,
                        },
                    }}
                />
            ),
        },
    ];

    return (
        <Box>
            <Typography
                variant="h6"
                sx={{ color: BRAND, fontWeight: 600, mb: 0.5 }}
            >
                Admin Approval
            </Typography>
            <Typography variant="body2" sx={{ color: "#6B5A5F", mb: 2 }}>
                Switch on the toggle to approve a person as admin.
            </Typography>

            <DataTable
                rows={rows}
                columns={columns}
                pagination={true}
                paginationPageSize={10}
            />
        </Box>
    );
};

export default AdminApproval;