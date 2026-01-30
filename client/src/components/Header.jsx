


import {AppBar , Toolbar} from "@mui/material";


const Header = () => {
    const logo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfteOPv0k3OoUtrq4M9roWmlN_XbzLMlOr0g&s";

    return (
        <AppBar color="secoundary" position="static">
            <Toolbar>
                <img src={logo} alt="Logo" style={{width:200, height:50}}/>
            </Toolbar>
        </AppBar>
    )
}

export default Header;