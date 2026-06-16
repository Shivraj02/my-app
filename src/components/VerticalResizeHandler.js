import React from 'react'
import { Separator } from 'react-resizable-panels'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const VerticalResizeHandler = () => {
    return (
        <Separator style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: "7px",
            border: "1px solid #cdcdcd",
            backgroundColor: "#f3f3f3"
        }}>
            <DragIndicatorIcon
                style={{
                    height: "18px",
                    fontSize: "14px",
                    color: "#757575",
                    transform: "rotate(90deg)",
                }}
            />
        </Separator>
    )
}

export default VerticalResizeHandler