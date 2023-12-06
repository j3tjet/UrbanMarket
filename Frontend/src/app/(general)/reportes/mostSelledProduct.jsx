"use client";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";

const AlignItemsList = ({ data }) => {

  return (
    <>
      <Typography variant="h6" component="h2" sx={{ my: 2 }}>
        Productos más vendidos
      </Typography>
      <List
        sx={{
          width: "100%",
          maxWidth: 360,
          bgcolor: "background.paper",
          overflowY: "scroll",
          maxHeight: 425,
        }}
      >
        {data.map((data) => {
          return (
            <>
              <ListItem
                alignItems="flex-start"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <ListItemAvatar>
                  <Avatar
                    alt={"producto"}
                    title={data.name}
                    src={
                      "https://amarket.com.bo/cdn/shop/products/7771609001448_c886ee2d-09be-4c6e-a448-ad1ca3ca3ac2_626x626.jpg?v=1671219389"
                    }
                    variant="rounded"
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={data.name}
                  title={data.description}
                  secondary={
                    <Fragment>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        maxHeight={40}
                        sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
                      >
                        {data.description}
                      </Typography>
                    </Fragment>
                  }
                  sx={{ flex: 1 }}
                />
                <Typography
                  component="div"
                  variant="subtitle1"
                  color="text.primary"
                  sx={{ paddingLeft: 2, fontWeight: "bold" }}
                >
                  {`Bs ${data.price}`}
                </Typography>
              </ListItem>
              <Divider variant="inset" component="li" />
            </>
          );
        })}
      </List>
    </>
  );
};

export default AlignItemsList;
