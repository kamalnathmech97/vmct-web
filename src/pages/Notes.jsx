import { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Snackbar,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import CloseIcon from "@mui/icons-material/Close";
import DataTable from "../components/datatable/DataTable";

/* ---------- design tokens ---------- */

const BRAND = "#681C32";
const BRAND_DARK = "#4D1425";
const BORDER = "#E8D9C8";
const SURFACE = "#FFFCF8";
const TINT = "#FDF5F7";
const ERROR = "#B3261E";

/* ---------- limits ---------- */

const TITLE_MAX = 100;
const NOTES_MAX = 5000;
const FILE_MAX_MB = 5;
const ALLOWED_EXT = ["pdf", "doc", "docx", "txt"];

const formatSize = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

const validateFile = (file) => {
  if (!file) return "";
  const ext = file.name.split(".").pop().toLowerCase();
  if (!ALLOWED_EXT.includes(ext))
    return `Unsupported file. Upload a ${ALLOWED_EXT.join(", ").toUpperCase()} file.`;
  if (file.size > FILE_MAX_MB * 1024 * 1024)
    return `File is too large. Maximum size is ${FILE_MAX_MB} MB.`;
  return "";
};

/* ---------- shared styles ---------- */

const inputSx = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: SURFACE,
    borderRadius: 2,
    "& fieldset": { borderColor: BORDER },
    "&:hover fieldset": { borderColor: BRAND },
    "&.Mui-focused fieldset": { borderColor: BRAND, borderWidth: 2 },
  },
  "& .MuiFormHelperText-root": { marginLeft: 0.5, marginRight: 0.5 },
};

const FieldLabel = ({ htmlFor, required, optional, error, children }) => (
  <Typography
    component="label"
    htmlFor={htmlFor}
    sx={{
      display: "flex",
      alignItems: "baseline",
      gap: 0.75,
      mb: 0.75,
      fontSize: 14,
      fontWeight: 600,
      color: error ? ERROR : "#3B2A2F",
    }}
  >
    {children}
    {required && (
      <Box component="span" sx={{ color: ERROR }} aria-hidden>
        *
      </Box>
    )}
    {optional && (
      <Box
        component="span"
        sx={{ fontSize: 12, fontWeight: 400, color: "#8A7A7F" }}
      >
        Optional
      </Box>
    )}
  </Typography>
);

const Notes = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const fileInputRef = useRef(null);

  const [tabValue, setTabValue] = useState(0);

  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);

  const [titleTouched, setTitleTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(false);

  const [selectedNote, setSelectedNote] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const notesHistory = [
    {
      id: 1,
      title: "Monthly Committee Meeting",
      createdAt: "03-12-2026 10:30 AM",
      enteredBy: "Admin",
      notes:
        "Discussed donations received during November. Finalized annadhanam activities and volunteer responsibilities.",
    },
    {
      id: 2,
      title: "Temple Festival Planning",
      createdAt: "02-12-2026 06:00 PM",
      enteredBy: "Kumar",
      notes:
        "Planned food distribution arrangements and transportation requirements for the festival.",
    },
    {
      id: 3,
      title: "Annual Budget Discussion",
      createdAt: "01-12-2026 04:00 PM",
      enteredBy: "Treasurer",
      notes:
        "Reviewed annual donations and expenses. Proposed budget for the upcoming year.",
    },
  ];

  /* ---------- history actions ---------- */

  const handleView = (rowData) => {
    setSelectedNote(rowData);
    setOpenDialog(true);
  };

  const handleDownload = (rowData) => {
    const content = `
Title: ${rowData.title}

Date & Time: ${rowData.createdAt}

Entered By: ${rowData.enteredBy}

Notes:
${rowData.notes}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${rowData.title}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const columns = [
    { headerName: "Title", field: "title", flex: 2, minWidth: 200 },
    { headerName: "Date & Time", field: "createdAt", flex: 1.5, minWidth: 170 },
    { headerName: "Entered By", field: "enteredBy", flex: 1, minWidth: 120 },
    {
      headerName: "View",
      width: 100,
      sortable: false,
      filter: false,
      cellRenderer: (params) => (
        <Tooltip title="View note">
          <IconButton
            aria-label={`View ${params.data.title}`}
            sx={{ color: BRAND }}
            onClick={() => handleView(params.data)}
          >
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
      ),
    },
    {
      headerName: "Download",
      width: 120,
      sortable: false,
      filter: false,
      cellRenderer: (params) => (
        <Tooltip title="Download note">
          <IconButton
            aria-label={`Download ${params.data.title}`}
            color="success"
            onClick={() => handleDownload(params.data)}
          >
            <DownloadIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  /* ---------- entry form ---------- */

  const titleError = !title.trim() ? "Enter a title for these notes" : "";
  const showTitleError = (submitted || titleTouched) && Boolean(titleError);

  const pickFile = (picked) => {
    if (!picked) return;
    const error = validateFile(picked);
    setFileError(error);
    setFile(error ? null : picked);
  };

  const removeFile = () => {
    setFile(null);
    setFileError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0]);
  };

  const handleClear = () => {
    setTitle("");
    setNotes("");
    removeFile();
    setTitleTouched(false);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (titleError || fileError) return;

    const payload = {
      title: title.trim(),
      notes: notes.trim(),
      file, // optional
    };

    console.log(payload);

    // API Call Here
    // Use FormData when a file is attached:
    // const formData = new FormData();
    // formData.append("title", payload.title);
    // formData.append("notes", payload.notes);
    // if (file) formData.append("file", file);

    handleClear();
    setToast(true);
  };

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          backgroundColor: "#FFFFFF",
          border: `1px solid ${BORDER}`,
          overflow: "hidden",
          boxShadow: "0 8px 28px rgba(104, 28, 50, 0.07)",
        }}
      >
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          variant={isMobile ? "fullWidth" : "standard"}
          sx={{
            px: { sm: 2 },
            borderBottom: `1px solid ${BORDER}`,
            backgroundColor: SURFACE,
            "& .MuiTab-root": {
              fontWeight: 600,
              textTransform: "none",
              fontSize: 15,
              minHeight: 52,
              color: "#8A6A73",
            },
            "& .Mui-selected": { color: `${BRAND} !important` },
            "& .MuiTabs-indicator": { backgroundColor: BRAND, height: 3 },
          }}
        >
          <Tab label="Notes entry" />
          <Tab label="Notes history" />
        </Tabs>

        {tabValue === 0 && (
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ p: { xs: 2.5, sm: 4 }, maxWidth: 960, mx: "auto" }}
          >
            <Typography
              variant="h6"
              component="h2"
              sx={{ color: BRAND, fontWeight: 700, lineHeight: 1.3, mb: 3 }}
            >
              Minutes of meeting
            </Typography>

            {/* Title */}
            <Box sx={{ mb: 2.5 }}>
              <FieldLabel htmlFor="note-title" required error={showTitleError}>
                Title
              </FieldLabel>
              <TextField
                id="note-title"
                fullWidth
                placeholder="e.g. Monthly committee meeting, December"
                value={title}
                onChange={(e) => setTitle(e.target.value.slice(0, TITLE_MAX))}
                onBlur={() => setTitleTouched(true)}
                error={showTitleError}
                helperText={
                  showTitleError ? titleError : `${title.length}/${TITLE_MAX}`
                }
                FormHelperTextProps={{
                  sx: { textAlign: showTitleError ? "left" : "right" },
                }}
                sx={inputSx}
              />
            </Box>

            {/* Notes */}
            <Box sx={{ mb: 2.5 }}>
              <FieldLabel htmlFor="note-body" optional>
                Notes
              </FieldLabel>
              <TextField
                id="note-body"
                fullWidth
                multiline
                minRows={isMobile ? 8 : 12}
                maxRows={isMobile ? 16 : 24}
                placeholder="Attendees, points discussed, decisions taken, action items..."
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, NOTES_MAX))}
                helperText={`${notes.length}/${NOTES_MAX}`}
                FormHelperTextProps={{ sx: { textAlign: "right" } }}
                sx={{
                  ...inputSx,
                  "& .MuiOutlinedInput-root": {
                    ...inputSx["& .MuiOutlinedInput-root"],
                    alignItems: "flex-start",
                    lineHeight: 1.7,
                  },
                }}
              />
            </Box>

            {/* Upload */}
            <Box>
              <FieldLabel optional error={Boolean(fileError)}>
                Attach notes file
              </FieldLabel>

              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept={ALLOWED_EXT.map((x) => `.${x}`).join(",")}
                aria-label="Upload notes file"
                onChange={(e) => pickFile(e.target.files?.[0])}
              />

              {!file ? (
                <Box
                  role="button"
                  tabIndex={0}
                  aria-label="Choose a notes file to upload"
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0.5,
                    px: 2,
                    py: 3,
                    textAlign: "center",
                    cursor: "pointer",
                    borderRadius: 2,
                    border: `2px dashed ${
                      fileError ? ERROR : dragging ? BRAND : BORDER
                    }`,
                    backgroundColor: dragging ? TINT : SURFACE,
                    transition: "background-color .15s, border-color .15s",
                    "&:hover": { borderColor: BRAND, backgroundColor: TINT },
                    "&:focus-visible": { outline: `2px solid ${BRAND}`, outlineOffset: 2 },
                  }}
                >
                  <UploadFileIcon sx={{ color: BRAND, fontSize: 32 }} />
                  <Typography sx={{ fontWeight: 600, color: "#3B2A2F" }}>
                    {isMobile ? "Tap to choose a file" : "Drag a file here, or click to browse"}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#8A7A7F" }}>
                    {ALLOWED_EXT.join(", ").toUpperCase()} up to {FILE_MAX_MB} MB
                  </Typography>
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: 2,
                    border: `1px solid ${BORDER}`,
                    backgroundColor: SURFACE,
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: 1.5,
                      backgroundColor: TINT,
                      color: BRAND,
                    }}
                  >
                    <InsertDriveFileOutlinedIcon />
                  </Box>
                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Typography noWrap sx={{ fontWeight: 600, color: "#3B2A2F" }}>
                      {file.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#8A7A7F" }}>
                      {formatSize(file.size)}
                    </Typography>
                  </Box>
                  <Tooltip title="Remove file">
                    <IconButton aria-label="Remove attached file" onClick={removeFile}>
                      <CloseIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}

              {fileError && (
                <Typography
                  role="alert"
                  variant="caption"
                  sx={{ display: "block", mt: 0.75, ml: 0.5, color: ERROR }}
                >
                  {fileError}
                </Typography>
              )}
            </Box>

            {/* Actions */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column-reverse", sm: "row" },
                justifyContent: { sm: "flex-end" },
                gap: 1.5,
                mt: 4,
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
                  "&:hover": { borderColor: BRAND_DARK, backgroundColor: TINT },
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
                Save notes
              </Button>
            </Box>
          </Box>
        )}

        {tabValue === 1 && (
          <Box sx={{ p: { xs: 1.5, sm: 3 } }}>
            <DataTable
              rows={notesHistory}
              columns={columns}
              pagination
              paginationPageSize={10}
            />
          </Box>
        )}
      </Paper>

      {/* View dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
        fullWidth
        fullScreen={isMobile}
        PaperProps={{ sx: { borderRadius: isMobile ? 0 : 3 } }}
      >
        <DialogTitle
          sx={{ color: BRAND, fontWeight: 700, borderBottom: `1px solid ${BORDER}` }}
        >
          {selectedNote?.title}
        </DialogTitle>

        <DialogContent sx={{ pt: 2.5 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, my: 2 }}>
            <Chip
              size="small"
              label={selectedNote?.createdAt}
              sx={{ backgroundColor: TINT, color: BRAND, fontWeight: 600 }}
            />
            <Chip
              size="small"
              label={`Entered by ${selectedNote?.enteredBy}`}
              sx={{ backgroundColor: TINT, color: BRAND, fontWeight: 600 }}
            />
          </Box>

          <Typography sx={{ whiteSpace: "pre-wrap", lineHeight: 1.8, color: "#3B2A2F" }}>
            {selectedNote?.notes}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, borderTop: `1px solid ${BORDER}` }}>
          <Button
            startIcon={<DownloadIcon />}
            onClick={() => selectedNote && handleDownload(selectedNote)}
            sx={{ color: BRAND, textTransform: "none", fontWeight: 600 }}
          >
            Download
          </Button>
          <Button
            variant="contained"
            disableElevation
            onClick={() => setOpenDialog(false)}
            sx={{
              backgroundColor: BRAND,
              textTransform: "none",
              fontWeight: 600,
              "&:hover": { backgroundColor: BRAND_DARK },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toast}
        autoHideDuration={3500}
        onClose={() => setToast(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setToast(false)}
          sx={{ width: "100%" }}
        >
          Notes saved
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Notes;