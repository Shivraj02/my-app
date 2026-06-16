'use client'
import React, { useEffect, useState } from 'react'
import {
    Panel,
    Group,
    Separator,
} from "react-resizable-panels";
import {
    AppBar,
    Toolbar,
    Typography,
    TextField,
    Box,
    FormControlLabel,
    Radio,
    RadioGroup,
    Button,
    Dialog,
    Checkbox
} from '@mui/material';
import GridSection, { darkBtnSx, outlinedDeleteSx } from '@/components/GridSection';
import moment from 'moment';
import VerticalResizeHandler from '@/components/VerticalResizeHandler';
import HorizontalResizeHandler from '@/components/HorizontalResizeHandler';
import QuotationInformationRegistration from '../quotation-registration/page';


const QuotationManagement = () => {

    const [useStatus, setUseStatus] = useState("USE");
    const [quotationRows, setQuotationRows] = useState([]);
    const [selectQuotations, setSelectQuotations] = useState([]);
    const [quotationSelectionModel, setQuotationSelectionModel] = useState([]);
    const [editedQuotationRows, setEditedQuotationRows] = useState([]);
    const [quotationNumber, setQuotationNumber] = useState("");
    const [selectedRowId, setSelectedRowId] = useState("");

    const [openQuotationForm, setOpenQuotationForm] = useState(false);

    const [contentRows, setContentRows] = useState([]);
    const [editedContentRows, setEditedContentRows] = useState([]);
    const [contentSelectionModel, setContentSelectionModel] = useState({ ids: new Set(), type: 'include' });
    const [screenName, setScreenName] = useState("");

    const [estimateRows, setEstimateRows] = useState([]);
    const [editedEstimateRows, setEditedEstimateRows] = useState([]);
    const [estimateSelectionModel, setEstimateSelectionModel] = useState({ ids: new Set(), type: 'include' });
    const [productName, setProductName] = useState("");

    const userId = sessionStorage.getItem("userId");

    useEffect(() => {
        fetchQuotations();
    }, [useStatus, quotationNumber]);

    useEffect(() => {

        const selectedId =
            quotationSelectionModel.ids?.values()?.next()?.value;
        if (selectedId) {
            fetchContents(selectedId);
        }

    }, [screenName, quotationSelectionModel]);

    useEffect(() => {
        const selectedId =
            quotationSelectionModel.ids?.values()?.next()?.value;
        if (selectedId) {
            fetchEstimates(selectedId)
        }
    }, [productName, quotationSelectionModel])

    const createProcessRowUpdate = (setRows, setEditedRows) => {
        return (newRow, oldRow) => {
            const updatedRow = { ...newRow };

            setRows((prev) =>
                prev.map((row) =>
                    row.id === updatedRow.id ? updatedRow : row
                )
            );

            setEditedRows((prev) => {
                const existing = prev.find((r) => r.id === updatedRow.id);

                if (existing) {
                    return prev.map((r) =>
                        r.id === updatedRow.id ? updatedRow : r
                    );
                }

                return [...prev, updatedRow];
            });

            return updatedRow;
        };
    };


    const processQuotationRowUpdate = createProcessRowUpdate(setQuotationRows, setEditedQuotationRows);
    const processContentRowUpdate = createProcessRowUpdate(setContentRows, setEditedContentRows);
    const processEstimateRowUpdate = createProcessRowUpdate(setEstimateRows, setEditedEstimateRows);



    const quotationColumns = [
        { field: "quotationNumber", headerName: "Quotation Number", flex: 1.2, minWidth: 160, headerAlign: "center", align: "center", cellClassName: "non-editable-cell" },
        { field: "receiver", headerName: "Receiver", flex: 0.8, minWidth: 200, headerAlign: "center", align: "center", },
        { field: "cc", headerName: "CC", flex: 0.8, minWidth: 150, headerAlign: "center", align: "center", },
        { field: "documentDate", headerName: "Document Date", flex: 1, minWidth: 110, headerAlign: "center", align: "center", renderCell: (params) => moment(params.row.documentDate).format("YYYY-MM-DD") },
        { field: "registration", headerName: "Registration", flex: 0.7, minWidth: 130, headerAlign: "center", align: "center", },
        { field: "productName", headerName: "Product Name", flex: 0.8, minWidth: 50, headerAlign: "center", align: "center", },
        { field: "validation", headerName: "Validation", flex: 0.8, minWidth: 110, headerAlign: "center", align: "center", },
        { field: "deliveryDate", headerName: "Delivery Date", flex: 1, minWidth: 110, headerAlign: "center", align: "center", valueFormatter: (value) => value ? moment(value).format("YYYY-MM-DD") : "", },
        { field: "deliveryWay", headerName: "Delivery Way", flex: 1, minWidth: 110, headerAlign: "center", align: "center", },
        {
            field: "useYn", headerName: "Use Status", flex: 1, minWidth: 110, headerAlign: "center", align: "center", editable: true,
            renderCell: (params) =>
                <Checkbox checked={params.value === 'Y'}
                    onChange={(e) => {
                        processQuotationRowUpdate(
                            {
                                ...params.row,
                                useYn: e.target.checked ? "Y" : "N"
                            },
                            params.row
                        );
                    }}
                />
        },
    ];

    const contentColumns = [
        { field: "productId", headerName: "Name", width: 60, headerAlign: "center", align: "center", editable: true },
        { field: "content", headerName: "Content", flex: 1, headerAlign: "center", align: "center", editable: true },
        {
            field: "screenName", headerName: "Screen Name", flex: 1, headerAlign: "center", align: "center", editable: true,
            preProcessEditCellProps: (params) => {
                const hasError = !params.props.value || params.props.value.trim() === "";
                return { ...params.props, error: hasError };
            },
        },
    ];

    const estimateColumns = [
        {
            field: "no", headerName: "No.", width: 60, headerAlign: "center", align: "center", sortable: false, filterable: false,
            renderCell: (params) => {
                return params.api.getRowIndexRelativeToVisibleRows(params.id) + 1;
            }
        },
        { field: "productNm", headerName: "Product", flex: 1, headerAlign: "center", align: "center", editable: true },
        { field: "content", headerName: "Content", flex: 2, headerAlign: "center", align: "center", editable: true },
        { field: "categoryCd", headerName: "* Category", flex: 1, headerAlign: "center", align: "center", editable: true },
        { field: "value", headerName: "S/Cost", flex: 0.8, headerAlign: "center", align: "center", editable: true },
        { field: "qty", headerName: "Product Quantity", flex: 1, headerAlign: "center", align: "center", editable: true },
        { field: "noOfDays", headerName: "No. of Days", flex: 0.8, headerAlign: "center", align: "center", editable: true },
        { field: "createdBy", headerName: "Created By", flex: 1, headerAlign: "center", align: "center", cellClassName: "non-editable-cell" },
        { field: "createdAt", headerName: "Created Date", flex: 1, headerAlign: "center", align: "center", valueFormatter: (value) => value ? moment(value).format("YYYY-MM-DD") : "", cellClassName: "non-editable-cell" }
    ];

    //Quotations

    const fetchQuotations = async () => {
        let apiUrl = "/api/quotations";
        const params = []

        if (useStatus === "USE") {
            params.push("useYn=Y");
        } else if (useStatus === "NOT_USE") {
            params.push("useYn=N");
        }

        if (quotationNumber) {
            params.push(
                `quotationNo=${encodeURIComponent(quotationNumber)}`
            );
        }

        if (params.length > 0) {
            apiUrl += `?${params.join("&")}`;
        }

        const response = await fetch(apiUrl, {
            method: "GET",
            credentials: "include"
        });
        const data = await response.json();
        setQuotationRows(data)
    }

    const fetchQuotationsById = async (id) => {
        const response = await fetch(`/api/quotations/${id}`, {
            method: "GET",
            credentials: "include"
        })
        const data = await response.json();
        return data;
    }

    const handleQuotationRowDoubleClick = async (param) => {
        const result = await fetchQuotationsById(param.row.id);
        if (result) {
            setOpenQuotationForm(true)
        }
        setSelectQuotations(result)
    }

    const handleDeleteQuotation = async () => {
        const selectedId = quotationSelectionModel.ids.values().next().value
        if (!selectedId) {
            alert("Please select a row to delete.");
            return;
        } try {

            const response = useStatus === "USE" ? await fetch(`/api/quotations/${selectedId}`, {
                method: "DELETE",
                credentials: "include",
            }) : await fetch(`/api/quotations/${selectedId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ useYn: "Y" }),
                credentials: "include"
            })

            if (response.ok) {
                fetchQuotations();
                setQuotationRows((prev) => {
                    prev.filter((r) => r.id !== selectedId)
                })
                setQuotationSelectionModel({ ids: new Set(), type: 'include' });
            } else {
                const err = await response.json();
                alert(`Delete failed: ${err.message || "Unknown error"}`);
            }

        } catch (error) {
            alert("Server error — could not delete product content.");
        }
    }

    const handleQuotationSelection = (newSelection) => {


        const selectedId = newSelection.ids.values().next().value;
        setQuotationSelectionModel(newSelection)
        setSelectedRowId(selectedId);

        if (newSelection.ids.size === 0) {
            setContentRows([])
            setEstimateRows([])
            return;
        }

        const selectedRow = quotationRows.find((row) => row.id === selectedId);
        if (selectedRow) {
            fetchContents(selectedRow.id)
            fetchEstimates(selectedRow.id)
        }

    }



    // Product Contents

    const fetchContents = async (quotationNo) => {
        if (!quotationNo) {
            setContentRows([]);
            return;
        }

        try {

            let apiUrl = `/api/product-content/${quotationNo}`;

            const params = [];

            if (screenName && screenName.trim() !== "") {
                params.push(
                    `screenName=${encodeURIComponent(screenName)}`
                );
            }

            if (params.length > 0) {
                apiUrl += `?${params.join("&")}`;
            }


            const response = await fetch(apiUrl, {
                method: "GET",
                credentials: "include",
            });

            const result = await response.json();

            setContentRows(result);

        } catch (error) {
            console.log("Server Error — could not load quotations");
        }
    };

    const handleAddContent = () => {
        const selectedId = quotationSelectionModel.ids.values().next().value
        if (!selectedId) {
            alert("Please select a quotation first.");
            return;
        }
        const newRow = {
            id: Date.now(),
            no: "",
            content: "",
            screenName: "",
            isNew: true,
        };

        setContentRows((prev) => [...prev, newRow]);

        setEditedContentRows((prev) => [...prev, newRow]);
    }

    const handleDeleteContent = async () => {
        const selectedId = contentSelectionModel.ids.values().next().value
        if (!selectedId) {
            alert("Please select a row to delete.");
            return;
        }

        try {
            const response = await fetch(`/api/product-content/${selectedId}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (response.ok) {
                setContentRows((prev) =>
                    prev.filter((r) => r.id !== selectedId)
                );
                setContentSelectionModel({ ids: new Set(), type: 'include' });
            } else {
                const err = await response.json();
                alert(`Delete failed: ${err.message || "Unknown error"}`);
            }
        } catch (error) {
            alert("Server error — could not delete product content.");
        }
    };

    //Estimates

    const fetchEstimates = async (quotationNo) => {
        if (!quotationNo) {
            setEstimateRows([]);
            return;
        }
        try {
            const params = [];

            let apiUrl = `/api/estimates/quotation/${quotationNo}`;

            if (productName && productName.trim !== "") {
                params.push(
                    `productName=${encodeURIComponent(productName)}`
                )
            }

            if (params.length > 0) {
                apiUrl += `?${params.join("&")}`
            }
            const response = await fetch(apiUrl, {
                method: "GET",
                credentials: "include",
            });
            const result = await response.json();
            setEstimateRows(result);
        } catch (error) {
            console.log("Server Error — could not load quotations");

        };
    }

    const handleAddEstimate = () => {
        const selectedId = quotationSelectionModel.ids.values().next().value
        if (!selectedId) {
            alert("Please select a Product content first.");
            return;
        }

        const newRow = {
            id: Date.now(),
            no: "",
            product: "",
            content: "",
            category: "",
            scost: "",
            productQuantity: "",
            noOfDays: "",
            createdBy: "",
            createdDate: "",
            useStatus: "",
            isNew: true
        };
        setEstimateRows((prev) => [...prev, newRow]);

        setEditedEstimateRows((prev) => [...prev, newRow]);

    }

    const handleDeleteEstimate = async () => {
        const selectedId = estimateSelectionModel.ids.values().next().value
        if (!selectedId) {
            alert("Please select a row to delete.");
            return;
        }

        try {
            const response = await fetch(`/api/estimates/${selectedId}`, {
                method: "DELETE",
                credentials: "include",
            });

            if (response.ok) {
                setEstimateRows((prev) =>
                    prev.filter((r) => r.id !== selectedId)
                );
                setEstimateSelectionModel({ ids: new Set(), type: 'include' });
            } else {
                const err = await response.json();
                alert(`Delete failed: ${err.message || "Unknown error"}`);
            }
        } catch (error) {
            alert("Server error — could not delete estimate.");
        }
    };

    const handleSave = async () => {

        const selectedId =
            quotationSelectionModel.ids.values().next().value;
        try {

            if (editedQuotationRows.length > 0) {
                await Promise.all(
                    editedQuotationRows.map((row) =>
                        fetch(`/api/quotations/${row.id}`, {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(row)
                        })
                    )
                );
                setEditedQuotationRows([]);
                fetchQuotations();
            }
            if (editedContentRows.length > 0) {

                await Promise.all(
                    editedContentRows.map((row) => {

                        const isNew = row.isNew;

                        const payload = {
                            productId: row.productId,
                            quotationNo: selectedId,
                            content: row.content,
                            screenName: row.screenName,
                            createdBy: isNew ? userId : row.createdBy,
                            updatedBy: !isNew ? userId : row.updatedBy
                        };

                        return fetch(
                            isNew
                                ? `/api/product-content`
                                : `/api/product-content/${row.id}`,
                            {
                                method: isNew ? "POST" : "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(payload)
                            }
                        );
                    })
                );

                setEditedContentRows([]);
                fetchContents(selectedId);
            }

            if (editedEstimateRows.length > 0) {

                await Promise.all(
                    editedEstimateRows.map((row) => {

                        const isNew = row.isNew;

                        const payload = {
                            productCategoryId: row.productCategoryId,
                            quotationNo: selectedId,
                            productNm: row.productNm,
                            content: row.content,
                            qty: row.qty,
                            noOfDays: row.noOfDays,
                            valueType: row.valueType,
                            value: row.value,
                            createdBy: isNew ? userId : row.createdBy,
                            updatedBy: !isNew ? userId : row.updatedBy,
                            remark: row.remark,
                            hsn: row.hsn,
                            categoryCd: row.categoryCd,
                            categoryTypeCd: row.categoryTypeCd,
                            productId: row.productId
                        };


                        return fetch(
                            isNew
                                ? `/api/estimates`
                                : `/api/estimates/${row.id}`,
                            {
                                method: isNew ? "POST" : "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(payload)
                            }
                        );
                    })
                );

                setEditedEstimateRows([]);

                fetchEstimates(selectedId);
            }

            alert("Updated Successfully");


        } catch (error) {
            console.log(error);
        }
    };

    const handleQuotationKeyDown = (params, event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

        event.preventDefault();

        const currentIndex = quotationRows.findIndex((row) => row.id === params.id);
        if (currentIndex === -1) return;

        const nextIndex =
            event.key === "ArrowDown"
                ? Math.min(currentIndex + 1, quotationRows.length - 1)
                : Math.max(currentIndex - 1, 0);

        const nextRow = quotationRows[nextIndex];
        if (!nextRow || nextRow.id === params.id) return;

        handleQuotationSelection({ ids: new Set([nextRow.id]), type: "include" });
    };


    return (
        <>
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    bgcolor: '#e2e2e2',
                    color: 'black',
                    border: '2px solid #cdcdcd',
                }}
            >
                <Toolbar
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 2,
                        alignItems: 'center',
                        py: 1,
                    }}
                >

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            minWidth: 300,
                            flex: '1 1 300px',
                        }}
                    >
                        <Typography>
                            Quotation Number
                        </Typography>

                        <TextField
                            placeholder="Search"
                            size="small"
                            value={quotationNumber}
                            onChange={(e) => {
                                setQuotationNumber(e.target.value)
                            }}
                            fullWidth
                            sx={{
                                bgcolor: 'white',
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            minWidth: 300,
                            flex: '1 1 300px',
                        }}
                    >
                        <Typography>
                            Receiver
                        </Typography>

                        <TextField
                            placeholder="Search Screen Name"
                            size="small"
                            value={screenName}
                            onChange={(e) => {
                                setScreenName(e.target.value)
                            }}
                            fullWidth
                            sx={{
                                bgcolor: 'white',
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            minWidth: 300,
                            flex: '1 1 300px',
                        }}
                    >
                        <Typography>
                            Product
                        </Typography>

                        <TextField
                            placeholder="Product Name"
                            size="small"
                            value={productName}
                            onChange={(e) => {
                                setProductName(e.target.value)
                            }}
                            fullWidth
                            sx={{
                                bgcolor: 'white',
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    {/* Status */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            flexWrap: 'wrap',
                        }}
                    >
                        <Typography>
                            Use Status
                        </Typography>

                        <RadioGroup
                            row
                            value={useStatus}
                            onChange={(e) => setUseStatus(e.target.value)}
                        >
                            <FormControlLabel
                                label="Use"
                                value="USE"
                                control={<Radio size="small" />}
                            />

                            <FormControlLabel
                                label="Not In Use"
                                value="NOT_USE"
                                control={<Radio size="small" />}
                            />

                            <FormControlLabel
                                label="All"
                                value="ALL"
                                control={<Radio size="small" />}
                            />
                        </RadioGroup>
                    </Box>

                    <Button
                        sx={{
                            ...darkBtnSx,
                            fontSize: "1.1rem",
                            px: 2.5,
                            py: 0.6
                        }}
                        size='medium'
                        onClick={handleSave}
                    >
                        Save
                    </Button>
                </Toolbar>
            </AppBar>
            <Toolbar />

            <Box sx={{ height: 'calc(100vh - 64px)' }}>
                <Group orientation="vertical">
                    <Panel minSize={60}>
                        <Group orientation='horizontal'>
                            <Panel defaultSize={370} minSize={350}>
                                <Box
                                    sx={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        overflow: "hidden"
                                    }}
                                >

                                    <GridSection
                                        title={"Quotation List"}
                                        columns={quotationColumns}
                                        rows={quotationRows}
                                        rowselectionModel={selectedRowId}
                                        onRowSelectionModelChange={handleQuotationSelection}
                                        onRowDoubleClick={handleQuotationRowDoubleClick}
                                        onCellKeyDown={handleQuotationKeyDown}
                                        buttons={[
                                            {
                                                label: "Revise",
                                                variant: "outlined",
                                                sx: darkBtnSx,
                                                onClick: () => {
                                                    console.log("Revise");
                                                }
                                            },
                                            {
                                                label: "Add",
                                                sx: darkBtnSx,
                                                onClick: () => {
                                                    setOpenQuotationForm(true);
                                                }
                                            },
                                            ...(useStatus === "USE"
                                                ? [
                                                    {
                                                        label: "Delete",
                                                        variant: "outlined",
                                                        sx: outlinedDeleteSx,
                                                        onClick: handleDeleteQuotation
                                                    }
                                                ]
                                                : []),

                                            ...(useStatus === "NOT_USE"
                                                ? [
                                                    {
                                                        label: "Restore",
                                                        variant: "outlined",
                                                        sx: outlinedDeleteSx,
                                                        onClick: handleDeleteQuotation
                                                    }
                                                ]
                                                : [])
                                        ]}
                                    />
                                    <Dialog
                                        open={openQuotationForm}
                                        onClose={() => {
                                            setOpenQuotationForm(false)
                                        }
                                        }
                                        maxWidth='md'
                                        fullWidth
                                    >
                                        <QuotationInformationRegistration onClose={() => {
                                            setOpenQuotationForm(false)
                                            fetchQuotations();
                                        }
                                        }
                                            quotationData={selectQuotations} />
                                    </Dialog>

                                </Box>
                            </Panel>
                            <HorizontalResizeHandler />

                            <Panel defaultSize={30} minSize={250}>
                                <GridSection
                                    title={"Product Content Details"}
                                    columns={contentColumns}
                                    rows={contentRows}
                                    processRowUpdate={processContentRowUpdate}
                                    onRowSelectionModelChange={setContentSelectionModel}
                                    buttons={[
                                        {
                                            label: "Add",
                                            sx: darkBtnSx,
                                            onClick: handleAddContent,
                                        },
                                        {
                                            label: "Delete",
                                            variant: "outlined",
                                            sx: outlinedDeleteSx,
                                            onClick: handleDeleteContent
                                        }
                                    ]}
                                />
                            </Panel>
                        </Group>
                    </Panel>

                    <VerticalResizeHandler />

                    <Panel minSize={200}>
                        <GridSection
                            title={"Product List"}
                            columns={estimateColumns}
                            rows={estimateRows}
                            processRowUpdate={processEstimateRowUpdate}
                            onRowSelectionModelChange={setEstimateSelectionModel}
                            buttons={[
                                {
                                    label: "Reschedule",
                                    variant: "outlined",
                                    sx: darkBtnSx,
                                    onClick: () => {
                                        console.log("Reschedule");
                                    }
                                },
                                {
                                    label: "Add",
                                    sx: darkBtnSx,
                                    onClick: handleAddEstimate
                                },
                                {
                                    label: "Delete",
                                    variant: "outlined",
                                    sx: outlinedDeleteSx,
                                    onClick: handleDeleteEstimate
                                }
                            ]}
                        />
                    </Panel>
                </Group>
            </Box>
        </>
    )
}

export default QuotationManagement