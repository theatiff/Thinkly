import { AppBar, Toolbar, Box, Typography, Button, } from '@mui/material';
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import AlertBox from '../../components/common/AlertBox';

export default function NavBar() {
    const cookie = Cookies.get(import.meta.env.VITE_TOKEN_KEY)
    return (
        <Box>
            <AppBar position="static" sx={{ backgroundColor: "transparent", borderBottom: "1px solid #3b6fe0", padding: "5px 0" }} elevation={0} >
                <Toolbar>
                    <Box sx={{ maxWidth: "1280px", width: "100%", marginLeft: "auto", marginRight: "auto" }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }} >
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "10px" }}>
                                    <img src="/images/logo.svg" width="55" alt="Thinkly" />
                                    <Typography
                                        sx={{
                                            fontFamily: "Platypi",
                                            color: "#334155"
                                        }}
                                        variant="h3"
                                        component="h3"
                                    >Thinkly</Typography>
                                </Box>
                            </Link>
                            <Box >
                            {
                                !cookie && <>
                                <Box sx={{ display: "flex", gap: 1.5 }}>
                                    <Button component={Link} to="/login" variant="outlined" sx={{ borderRadius: "100px", px: 3 }}>Login</Button>
                                    <Button component={Link} to="/registration" variant="contained" disableElevation sx={{ borderRadius: "100px", px: 3 }}>Join</Button>
                                </Box>
                                </>
                            }
                            </Box>
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>
            <AlertBox />
        </Box>
    );
}