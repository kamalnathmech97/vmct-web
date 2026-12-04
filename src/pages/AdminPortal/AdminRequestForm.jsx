import { useState } from "react";
import {
    Box,
    Button,
    FormControlLabel,
    Radio,
    RadioGroup,
    TextField,
    Typography,
} from "@mui/material";

const BRAND = "#681C32";
const BRAND_DARK = "#521426";
const BORDER = "#E8D9C8";
const SURFACE = "#FFFCF8";
const ERROR = "#B3261E";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- shared styles ---------- */

const inputSx = {
    "& .MuiOutlinedInput-root": {
        backgroundColor: SURFACE,
        borderRadius: 2,
        minHeight: 48,
        "& fieldset": { borderColor: BORDER },
        "&:hover fieldset": { borderColor: BRAND },
        "&.Mui-focused fieldset": {
            borderColor: BRAND,
            borderWidth: 2,
        },
    },
    // 16px prevents iOS Safari from zooming in when an input is focused
    "& .MuiInputBase-input": { fontSize: 16 },
    "& .MuiFormHelperText-root": { marginLeft: 0.5 },
};

const radioSx = {
    color: BRAND,
    "&.Mui-checked": { color: BRAND },
};

/* ---------- label-on-top wrapper ---------- */

const Field = ({ label, htmlFor, required, error, sx, children }) => (
    <Box sx={sx}>
        <Typography
            component="label"
            htmlFor={htmlFor}
            sx={{
                display: "block",
                mb: 0.75,
                fontSize: 14,
                fontWeight: 600,
                color: error ? ERROR : "#3B2A2F",
            }}
        >
            {label}
            {required && (
                <Box component="span" sx={{ color: ERROR, ml: 0.5 }} aria-hidden>
                    *
                </Box>
            )}
        </Typography>
        {children}
    </Box>
);

/* ---------- Yes / No question ---------- */

const YesNoField = ({ label, name, value, onChange, error, helperText }) => (
    <Field label={label} required error={error}>
        <Box
            sx={{
                border: `1px solid ${error ? ERROR : BORDER}`,
                borderRadius: 2,
                backgroundColor: SURFACE,
                px: 2,
                minHeight: 48,
                display: "flex",
                alignItems: "center",
            }}
        >
            <RadioGroup
                row
                name={name}
                value={value}
                onChange={onChange}
                aria-label={label}
            >
                <FormControlLabel
                    value="yes"
                    control={<Radio sx={radioSx} />}
                    label="Yes"
                    sx={{ mr: 4 }}
                />
                <FormControlLabel
                    value="no"
                    control={<Radio sx={radioSx} />}
                    label="No"
                />
            </RadioGroup>
        </Box>
        <Typography
            variant="caption"
            sx={{
                display: "block",
                minHeight: 20,
                mt: 0.5,
                ml: 0.5,
                color: ERROR,
            }}
        >
            {helperText || " "}
        </Typography>
    </Field>
);

const emptyForm = {
    fullName: "",
    mobile: "",
    email: "",
    isTrustee: "",
    isCommitteeMember: "",
};

const AdminRequestForm = ({ onSubmit }) => {
    const [form, setForm] = useState(emptyForm);
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const setField = (name) => (e) =>
        setForm((f) => ({ ...f, [name]: e.target.value }));

    const markTouched = (name) => () =>
        setTouched((t) => ({ ...t, [name]: true }));

    const errors = {
        fullName: !form.fullName.trim() ? "Enter your full name" : "",
        mobile: !/^\d{10}$/.test(form.mobile)
            ? "Enter a valid 10 digit mobile number"
            : "",
        email: !EMAIL_REGEX.test(form.email.trim())
            ? "Enter a valid email address"
            : "",
        isTrustee: !form.isTrustee ? "Please select Yes or No" : "",
        isCommitteeMember: !form.isCommitteeMember
            ? "Please select Yes or No"
            : "",
    };

    const show = (name) => (submitted || touched[name]) && Boolean(errors[name]);
    const helper = (name) => (show(name) ? errors[name] : " ");

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);

        if (Object.values(errors).some(Boolean)) return;

        const payload = {
            fullName: form.fullName.trim(),
            mobile: form.mobile,
            email: form.email.trim(),
            isTrustee: form.isTrustee === "yes",
            isCommitteeMember: form.isCommitteeMember === "yes",
        };

        // TODO: call your admin request API here
        console.log("Admin Request:", payload);
        if (onSubmit) onSubmit(payload);
    };

    const handleClear = () => {
        setForm(emptyForm);
        setTouched({});
        setSubmitted(false);
    };

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: 880,
                mx: "auto",
                mt: 2,
                overflow: "hidden",
                borderRadius: 3,
                border: `1px solid ${BORDER}`,
                backgroundColor: "#FFFFFF",
                boxShadow: "0 8px 28px rgba(104, 28, 50, 0.07)",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    px: { xs: 2, sm: 4 },
                    py: { xs: 1.5, sm: 2.5 },
                    borderBottom: `1px solid ${BORDER}`,
                    borderLeft: `5px solid ${BRAND}`,
                    backgroundColor: SURFACE,
                }}
            >
                <Typography
                    variant="h6"
                    component="h2"
                    sx={{ fontWeight: 700, color: BRAND, lineHeight: 1.3 }}
                >
                    Admin Request
                </Typography>
                <Typography variant="body2" sx={{ color: "#6B5A5F", mt: 0.25 }}>
                    Fill in your details to request admin access.
                </Typography>
            </Box>

            {/* Form */}
            <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{ p: { xs: 2, sm: 4 } }}
            >
                <Box
                    sx={{
                        display: "grid",
                        columnGap: { xs: 2, md: 3 },
                        rowGap: 0.5,
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, minmax(0, 1fr))",
                        },
                        "& > *": { minWidth: 0 },
                    }}
                >
                    {/* Full Name */}
                    <Field
                        label="Full Name"
                        htmlFor="fullName"
                        required
                        error={show("fullName")}
                    >
                        <TextField
                            id="fullName"
                            fullWidth
                            placeholder="Enter your full name"
                            value={form.fullName}
                            onChange={setField("fullName")}
                            onBlur={markTouched("fullName")}
                            error={show("fullName")}
                            helperText={helper("fullName")}
                            sx={inputSx}
                        />
                    </Field>

                    {/* Mobile Number */}
                    <Field
                        label="Mobile Number"
                        htmlFor="mobile"
                        required
                        error={show("mobile")}
                    >
                        <TextField
                            id="mobile"
                            fullWidth
                            placeholder="10 digit mobile number"
                            value={form.mobile}
                            onChange={(e) =>
                                setForm((f) => ({
                                    ...f,
                                    mobile: e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 10),
                                }))
                            }
                            onBlur={markTouched("mobile")}
                            error={show("mobile")}
                            helperText={helper("mobile")}
                            inputProps={{ inputMode: "numeric" }}
                            sx={inputSx}
                        />
                    </Field>

                    {/* Email Address */}
                    <Field
                        label="Email Address"
                        htmlFor="email"
                        required
                        error={show("email")}
                        sx={{ gridColumn: { sm: "1 / -1" } }}
                    >
                        <TextField
                            id="email"
                            type="email"
                            fullWidth
                            placeholder="name@example.com"
                            value={form.email}
                            onChange={setField("email")}
                            onBlur={markTouched("email")}
                            error={show("email")}
                            helperText={helper("email")}
                            inputProps={{ inputMode: "email" }}
                            sx={inputSx}
                        />
                    </Field>

                    {/* Are you a Trustee? */}
                    <YesNoField
                        label="Are you a Trustee?"
                        name="isTrustee"
                        value={form.isTrustee}
                        onChange={setField("isTrustee")}
                        error={show("isTrustee")}
                        helperText={show("isTrustee") ? errors.isTrustee : ""}
                    />

                    {/* Are you a Committee Member? */}
                    <YesNoField
                        label="Are you a Committee Member?"
                        name="isCommitteeMember"
                        value={form.isCommitteeMember}
                        onChange={setField("isCommitteeMember")}
                        error={show("isCommitteeMember")}
                        helperText={
                            show("isCommitteeMember")
                                ? errors.isCommitteeMember
                                : ""
                        }
                    />
                </Box>

                {/* Actions */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column-reverse", sm: "row" },
                        justifyContent: { sm: "flex-end" },
                        gap: 1.5,
                        mt: 3,
                        pt: 3,
                        borderTop: `1px solid ${BORDER}`,
                    }}
                >
                    <Button
                        variant="outlined"
                        onClick={handleClear}
                        sx={{
                            minWidth: 140,
                            height: 48,
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: BRAND,
                            color: BRAND,
                            "&:hover": {
                                borderColor: BRAND_DARK,
                                backgroundColor: "#FDF5F7",
                            },
                        }}
                    >
                        Clear
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disableElevation
                        sx={{
                            minWidth: 160,
                            height: 48,
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                            backgroundColor: BRAND,
                            "&:hover": { backgroundColor: BRAND_DARK },
                        }}
                    >
                        Submit
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default AdminRequestForm;