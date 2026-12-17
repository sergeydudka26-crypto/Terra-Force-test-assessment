"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/src/providers/AuthProvider";
import {
    Button,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Box,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import StoreIcon from "@mui/icons-material/Store";
import FactoryIcon from "@mui/icons-material/Factory";
import PeopleIcon from "@mui/icons-material/People";
import GroupIcon from "@mui/icons-material/Group";
import LogoutIcon from "@mui/icons-material/Logout";

const links = [
    { href: "/", label: "Home", icon: <HomeIcon /> },
    { href: "/cars", label: "Cars", icon: <DirectionsCarIcon /> },
    { href: "/dealers", label: "Dealers", icon: <StoreIcon /> },
    { href: "/manufacturers", label: "Manufacturers", icon: <FactoryIcon /> },
    { href: "/employees", label: "Employees", icon: <PeopleIcon /> },
    { href: "/users", label: "Users", icon: <GroupIcon /> },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { isAuthenticated, logout, user } = useAuth();

    if (!isAuthenticated) return null;

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 240,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: 240,
                    boxSizing: "border-box",
                    backgroundColor: "#121417",
                    color: "#F4F5F6",
                    borderRight: "1px solid rgba(255, 255, 255, 0.08)",
                },
            }}
        >
            <Box
                sx={{
                    p: 2,
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Typography
                    variant="subtitle2"
                    sx={{ color: "#F4F5F6", fontWeight: 600 }}
                >
                    {user?.name ?? "User"}
                </Typography>
                <Button
                    onClick={logout}
                    size="small"
                    color="inherit"
                    sx={{ minWidth: "auto", p: 0.5 }}
                >
                    <LogoutIcon fontSize="small" />
                </Button>
            </Box>
            <List>
                {links.map(({ href, label, icon }) => {
                    const isActive =
                        href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(href);
                    return (
                        <ListItem key={href} disablePadding>
                            <ListItemButton
                                component={Link}
                                href={href}
                                selected={isActive}
                                sx={{
                                    "&.Mui-selected": {
                                        backgroundColor: "#1A1D23",
                                        "&:hover": {
                                            backgroundColor: "#1A1D23",
                                        },
                                        color: "#5E6AD2",
                                        "& .MuiListItemIcon-root": {
                                            color: "#5E6AD2",
                                        },
                                    },
                                    "&:hover": { backgroundColor: "#1A1D23" },
                                }}
                            >
                                <ListItemIcon
                                    sx={{ color: "#8A8F98", minWidth: 40 }}
                                >
                                    {icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={label}
                                    primaryTypographyProps={{ fontSize: 14 }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Drawer>
    );
}
