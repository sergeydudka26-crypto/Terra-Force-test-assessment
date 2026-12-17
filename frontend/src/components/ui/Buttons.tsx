import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import Link from "next/link";
import React from "react";

export const CreateButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Button 
        component={Link} 
        href={href} 
        variant="contained" 
        startIcon={<AddIcon />}
        sx={{ backgroundColor: '#5E6AD2', borderRadius: '6px' }}
    >
        {children}
    </Button>
);

export const EditButton = ({ onClick, children = "Edit" }: { onClick: () => void; children?: React.ReactNode }) => (
    <Button
        variant="outlined"
        size="small"
        onClick={onClick}
    >
        {children}
    </Button>
);

export const DeleteButton = ({ onClick, children = "Delete" }: { onClick: () => void; children?: React.ReactNode }) => (
    <Button
        variant="outlined"
        color="error"
        size="small"
        onClick={onClick}
    >
        {children}
    </Button>
);
