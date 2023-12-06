"use client";
import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";

export default function ActionAreaCard({ title, amount, color, icono, fun }) {
  return (
    <Card sx={{ maxWidth: "100%", height: "100%", backgroundColor: color }}>
      <CardActionArea sx={{ height: "100%" }} onClick={fun}>
        <CardContent sx={{ height: "100%", color: "white" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <Typography gutterBottom variant="h5" component="div">
                {title}
              </Typography>
              <Typography gutterBottom variant="h4" component="div" fontWeight={"bold"}>
                {title === "Ingresos" ? "Bs. " + amount : amount}
              </Typography>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                backgroundColor: "white",
                height: "50px",
                width: "50px",
                borderRadius: "50%",
                justifyContent: "center",
                alignItems: "center",
                color: color,
              }}
            >
              <Typography
                variant="body2"
                component="div"
                sx={{ marginY: "10px" }}
              >
                {icono}
              </Typography>
            </div>
          </div>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
