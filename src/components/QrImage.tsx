"use client";

import { Box, Button, Typography, Paper } from "@mui/material";
import Image from "next/image";
import PrintIcon from "@mui/icons-material/Print";

interface Props {
  qrImageUrl: string;
}

export default function QrImage({ qrImageUrl }: Props) {
  const handleQRImagePrint = () => {
    const imageWindow = window.open("");
    if (imageWindow) {
      imageWindow.document.write(`
        <html>
          <head><title>Print QR Code</title></head>
          <body style="display:flex; justify-content:center; align-items:center; height:100vh; margin:0;">
            <img src="${qrImageUrl}" style="width: 400px; border: 1px solid #eee;" />
            <script>window.onload = () => { window.print(); window.close(); };</script>
          </body>
        </html>
      `);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
          textAlign: "center",
          maxWidth: 300,
          background: "linear-gradient(to bottom, #ffffff, #f9f9f9)",
        }}
      >
        <Typography
          variant="h6"
          sx={{ mb: 2, fontWeight: "bold", color: "#333" }}
        >
          Your QR Code
        </Typography>

        <Box
          sx={{
            border: "2px dashed #ccc",
            p: 1,
            borderRadius: 2,
            bgcolor: "#fff",
            mb: 3,
            display: "inline-block",
          }}
        >
          <Image
            src={qrImageUrl}
            width={180}
            height={180}
            alt="qr-code"
            style={{ borderRadius: "8px" }}
          />
        </Box>

        <Button
          variant="contained"
          fullWidth
          startIcon={<PrintIcon />}
          onClick={handleQRImagePrint}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontSize: "1rem",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            bgcolor: "#1976d2",
            "&:hover": {
              bgcolor: "#1565c0",
              boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.15)",
            },
          }}
        >
          Print
        </Button>
      </Paper>
    </Box>
  );
}
