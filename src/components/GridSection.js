import React, { useState } from 'react'
import {
    Typography,
    Paper,
    Box,
    Button
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import MenuIcon from "@mui/icons-material/Menu";


export const darkBtnSx = {
    backgroundColor: "#3B3226",
    color: "#fff",
    "&:hover": { backgroundColor: "#2A241C" },
    fontSize: "0.75rem",
    px: 1.5,
    py: 0.5,
    minWidth: 0,
    textTransform: "none",
};

export const outlinedDeleteSx = {
    color: "#3B3226",
    borderColor: "#3B3226",
    fontSize: "0.75rem",
    px: 1.5,
    py: 0.5,
    minWidth: 0,
    textTransform: "none",
    "&:hover": { borderColor: "#2A241C", backgroundColor: "rgba(59,50,38,0.05)" },
};

const SectionTitle = ({ children }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, marginLeft: 1 }}>
        {children && (
            <MenuIcon
                sx={{
                    fontSize: 16,
                    color: "#555"
                }}
            />
        )}
        <Typography variant="subtitle1" fontWeight={600} fontSize="0.95rem">
            {children}
        </Typography>
    </Box>
);

const GridSection = ({
    title,
    rows,
    columns,
    processRowUpdate,
    onRowClick,
    onRowDoubleClick,
    selectedRowId,
    onRowSelectionModelChange,
    rowModesModel,
    onRowModesModelChange,
    onCellClick,
    checkboxSelection,
    disableMultipleRowSelection,
    isRowSelectable,
    onCellKeyDown,
    rowSelectionModel,
    buttons = []
}) => {
    return (
        <Paper elevation={1} sx={{ backgroundColor: "#ffffff", height: "100%", overflow: "hidden" }}>
            <Box sx={{
                display: 'flex', flexDirection: 'row', justifyContent: 'space-between', borderLeft: '1px solid #d9d9d9',
                borderRight: '1px solid #d9d9d9',
            }}>
                <SectionTitle>{title}</SectionTitle>
                <Box sx={{ display: 'flex', gap: 1, margin: 1 }}>
                    {buttons.map((button, index) => (
                        <Button
                            key={index}
                            variant={button.variant || "contained"}
                            size="medium"
                            onClick={button.onClick}
                            sx={button.sx || darkBtnSx}
                        >
                            {button.label}
                        </Button>
                    ))}

                </Box>
            </Box>
            <Box sx={{ height: "100%", overflow: "hidden", minHeight: 0 }}>
                <DataGrid
                    columns={columns}
                    rows={rows}
                    pageSizeOptions={[5, 10]}
                    hideFooter
                    rowHeight={40}
                    processRowUpdate={processRowUpdate}
                    onProcessRowUpdateError={(error) => console.log(error)}
                    onRowClick={onRowClick}
                    onRowDoubleClick={onRowDoubleClick}
                    disableMultipleRowSelection={disableMultipleRowSelection}
                    rowSelectionModel={rowSelectionModel}
                    onRowSelectionModelChange={onRowSelectionModelChange}
                    rowModesModel={rowModesModel}
                    onRowModesModelChange={onRowModesModelChange}
                    onCellClick={onCellClick}
                    onCellKeyDown={onCellKeyDown}
                    checkboxSelection={checkboxSelection}
                    isRowSelectable={isRowSelectable}
                    getRowClassName={(params) => {
                        if (selectedRowId !== undefined && params.id === selectedRowId) {
                            return "selected-row";
                        }
                        return params.indexRelativeToCurrentPage % 2 === 0
                            ? "even-row"
                            : "odd-row"
                    }}
                    sx={{
                        "& .MuiDataGrid-row": {
                            cursor: "pointer"
                        },
                        "& .MuiDataGrid-row.Mui-selected": {
                            backgroundColor: "#a68e7c !important"
                        },
                        "& .MuiDataGrid-cell": {
                            boxShadow: `
                                    inset -0.5px 0 0 #5d5d5d6c,
                                    inset 0 -0.5px 0 #5d5d5d6c
                                    `
                        },
                        "& .MuiDataGrid-columnHeader": {
                            backgroundColor: "#f3f3f3",
                            boxShadow: "inset -0.5px 0 0 #5d5d5d6c"
                        },
                        "& .MuiDataGrid-columnHeader:focus": {
                            outline: "none"
                        },
                        "& .MuiDataGrid-columnSeparator": {
                            opacity: 0
                        },
                        "& .non-editable-cell": {
                            cursor: 'not-allowed',
                            backgroundColor: '#e6e6e68e'
                        },
                        "& .even-row": {
                            backgroundColor: "#ffffff"
                        },

                        "& .odd-row": {
                            backgroundColor: "#fdfdfd"
                        },
                        ".selected-row": {
                            backgroundColor: "#a68e7c !important",
                            "&:hover": { backgroundColor: "#967e6e !important" }
                        },
                        "& .mandatory-header": {
                            backgroundColor: '#fcff546c !important',
                            color: '#000',
                        }
                    }}
                />
            </Box>
        </Paper>
    )
}

export default GridSection
