import React from 'react'
import { Separator } from 'react-resizable-panels'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const HorizontalResizeHandler = () => {
    return (
        <Separator style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: "6px",
            backgroundColor: "#f3f3f3"
        }}>
            <DragIndicatorIcon
                style={{
                    width: "18px",
                    fontSize: "14px",
                    color: "#757575",
                }}
            />
        </Separator>
    )
}

export default HorizontalResizeHandler