import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom"; 
import { dishes } from "../data/dishes";

const colors = ["#fef6e4", "#ffe4ec", "#f5e0c3"];

export default function DishCards() {
  return (
    <Box sx={{ flexGrow: 1, p: 3, mt: 10 }}>
      <Grid container spacing={3} justifyContent={"center"}>
        {dishes.map((dish, index) => (
          <Grid key={dish.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                borderRadius: "20px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.02)" },
                background: colors[index % colors.length],
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <Link
                to={`/product/${dish.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Box
                  sx={{
                    height: "200px",
                    width: "300px",
                    overflow: "hidden",
                    borderTopLeftRadius: "20px",
                    borderTopRightRadius: "20px",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={`/${dish.file}`}
                    alt={dish.name}
                    sx={{
                      height: "100%",
                      width: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>

                <CardContent
                  sx={{
                    flexGrow: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="div"
                    sx={{
                      fontWeight: "600",
                      textAlign: "center",
                      color: "#5C4033",
                    }}
                  >
                    {dish.name}
                  </Typography>
                </CardContent>
              </Link>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
