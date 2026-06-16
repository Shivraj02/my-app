import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";


const QuotationInformationRegistration = ({ onClose, quotationData }) => {
    const [formData, setFormData] = useState({
        receiver: "",
        cc: "",
        documentDate: "",
        registration: "",
        validation: "",
        deliveryDate: "",
        deliveryWay: "",
        payment: "",
        freeMaintenance: "",
    });

    useEffect(() => {

        if (quotationData) {

            setFormData({
                receiver: quotationData.receiver || "",
                cc: quotationData.cc || "",
                documentDate: quotationData.documentDate || "",
                registration: quotationData.registration || "",
                validation: quotationData.validation || "",
                deliveryDate: quotationData.deliveryDate || "",
                deliveryWay: quotationData.deliveryWay || "",
                payment: quotationData.payment || "",
                freeMaintenance:
                    quotationData.freeMaintenance || "",
            });
        }

    }, [quotationData]);

    const handleChange = (field, value) => {
        setFormData({
            ...formData,
            [field]: value,
        });
    };

    const handleSave = async () => {
        try {
            const isEditMode = quotationData?.id;
            const userId = sessionStorage.getItem("userId");
            const payload = {
                ...formData,
                ...(!isEditMode && {
                    createdBy: userId,
                }),

                ...(isEditMode && {
                    updatedBy: userId,
                }),
            };
            const response = await fetch(isEditMode
                ? `/api/quotations/${quotationData.id}`
                : "/api/quotations", {
                method: isEditMode ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
                credentials: "include",
            });

            const result = await response.json();
            console.log("result for :", result)
            if (result) {
                alert("Quotation saved successfully");
                console.log(result);
            } else {
                alert(result.message || "Save failed");
            }

        } catch (error) {
            console.error("Save Error:", error);
            alert("Server Error");
        }
    };

    return (
        <Box>
            <Paper elevation={3} sx={{ p: 2 }}>
                {/* Header */}
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                >
                    <Typography variant="h6" fontWeight="bold">
                        Quotation Information Registration.
                    </Typography>

                    <Box>
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{ mr: 1 }}
                            onClick={handleSave}
                        >
                            Save
                        </Button>

                        <Button variant="outlined" color="inherit" onClick={onClose}>
                            Close
                        </Button>
                    </Box>
                </Box>

                {/* Form Table */}
                <Table>
                    <TableBody>

                        <TableRow>
                            <TableCell width="25%">
                                <span style={{ color: "red" }}>*</span> Receiver
                            </TableCell>

                            <TableCell>
                                <Select
                                    fullWidth
                                    value={formData.receiver}
                                    onChange={(e) =>
                                        handleChange("receiver", e.target.value)
                                    }
                                    size="small"
                                >
                                    <MenuItem value="Focustek">Focustek</MenuItem>
                                    <MenuItem value="KOMOS">KOMOS</MenuItem>
                                </Select>
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>CC</TableCell>

                            <TableCell>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={formData.cc}
                                    onChange={(e) =>
                                        handleChange("cc", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Document Date</TableCell>

                            <TableCell>
                                <TextField
                                    type="datetime-local"
                                    fullWidth
                                    size="small"
                                    value={formData.documentDate}
                                    onChange={(e) =>
                                        handleChange("documentDate", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Registration</TableCell>

                            <TableCell>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={formData.registration}
                                    onChange={(e) =>
                                        handleChange("registration", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Validation</TableCell>

                            <TableCell>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={formData.validation}
                                    onChange={(e) =>
                                        handleChange("validation", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Delivery Date</TableCell>

                            <TableCell>
                                <TextField
                                    type="datetime-local"
                                    fullWidth
                                    size="small"
                                    value={formData.deliveryDate}
                                    onChange={(e) =>
                                        handleChange("deliveryDate", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Delivery Way</TableCell>

                            <TableCell>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={formData.deliveryWay}
                                    onChange={(e) =>
                                        handleChange("deliveryWay", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Payment</TableCell>

                            <TableCell>
                                <Select
                                    fullWidth
                                    size="small"
                                    value={formData.payment}
                                    onChange={(e) =>
                                        handleChange("payment", e.target.value)
                                    }
                                    displayEmpty
                                >
                                    <MenuItem value="">
                                        <em>Select Payment</em>
                                    </MenuItem>

                                    <MenuItem value="ONLINE">
                                        Online
                                    </MenuItem>

                                    <MenuItem value="CASH">
                                        Cash
                                    </MenuItem>

                                    <MenuItem value="BANK_TRANSFER">
                                        Bank Transfer
                                    </MenuItem>
                                </Select>
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            <TableCell>Free Maintenance</TableCell>

                            <TableCell>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={formData.freeMaintenance}
                                    onChange={(e) =>
                                        handleChange("freeMaintenance", e.target.value)
                                    }
                                />
                            </TableCell>
                        </TableRow>

                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};

export default QuotationInformationRegistration;